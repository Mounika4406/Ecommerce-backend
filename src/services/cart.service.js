import prisma from "../prisma.js";
import { reserveStock } from "./inventory.service.js";
import { calculatePrice } from "./pricingEngine.js";

/**
 * Add item to cart + reserve inventory
 */
export async function addItem({ userId, variantId, quantity }) {
  return prisma.$transaction(async (tx) => {

    // 1. Get or create active cart
    let cart = await tx.cart.findFirst({
      where: { userId, status: "ACTIVE" },
    });

    if (!cart) {
      cart = await tx.cart.create({
        data: { userId, status: "ACTIVE" },
      });
    }

    // 2. Reserve stock (CRITICAL)
    await reserveStock(tx, variantId, quantity);

    // 3. Calculate & snapshot price
    const pricing = await calculatePrice({
      variantId,
      quantity,
    });

    // 4. Create cart item
    return tx.cartItem.create({
      data: {
        cartId: cart.id,
        variantId,
        quantity,
        priceSnapshotUnit: pricing.unitPrice,
        discountBreakdownSnapshot: pricing.discounts,
        reservationExpiresAt: new Date(
          Date.now() + 15 * 60 * 1000 // 15 mins
        ),
      },
    });
  });
}
export const removeItem = async (cartItemId) => {
  return prisma.$transaction(async (tx) => {
    const item = await tx.cartItem.findUnique({
      where: { id: cartItemId },
    });

    if (!item) {
      throw new Error("Cart item not found");
    }

    // Release reserved inventory
    await tx.variant.update({
      where: { id: item.variantId },
      data: {
        reservedQuantity: {
          decrement: item.quantity,
        },
      },
    });

    // Delete cart item
    await tx.cartItem.delete({
      where: { id: cartItemId },
    });

    return {
      message: "Item removed from cart",
      releasedQuantity: item.quantity,
    };
  });
};
export const checkout = async (userId) => {
  return prisma.$transaction(async (tx) => {
    // 1. Get active cart with items
    const cart = await tx.cart.findFirst({
      where: { userId, status: "ACTIVE" },
      include: { items: true },
    });

    if (!cart || cart.items.length === 0) {
      throw new Error("Cart is empty");
    }

    let orderTotal = 0;

    // 2. Process each cart item
    for (const item of cart.items) {
      const variant = await tx.variant.findUnique({
        where: { id: item.variantId },
      });

      if (!variant) {
        throw new Error("Variant not found during checkout");
      }

      if (variant.reservedQuantity < item.quantity) {
        throw new Error("Insufficient reserved stock");
      }

      // 3. Deduct inventory
      await tx.variant.update({
        where: { id: item.variantId },
        data: {
          stockQuantity: { decrement: item.quantity },
          reservedQuantity: { decrement: item.quantity },
        },
      });

      orderTotal += Number(item.priceSnapshotUnit) * item.quantity;
    }

    // 4. Create order
    const order = await tx.order.create({
      data: {
        userId,
        total: orderTotal,
        items: {
          create: cart.items.map((item) => ({
            variantId: item.variantId,
            quantity: item.quantity,
            price: item.priceSnapshotUnit,
          })),
        },
      },
    });

    // 5. Mark cart completed
    await tx.cart.update({
      where: { id: cart.id },
      data: { status: "COMPLETED" },
    });

    return order;
  });
};

