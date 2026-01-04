import prisma from "../prisma.js";

/**
 * Reserve stock when item is added to cart
 */
export async function reserveStock(tx, variantId, quantity) {
  const variant = await tx.variant.findUnique({
    where: { id: variantId },
    select: {
      stockQuantity: true,
      reservedQuantity: true,
    },
  });

  if (!variant) {
    throw new Error("Variant not found");
  }

  const available =
    variant.stockQuantity - variant.reservedQuantity;

  if (available < quantity) {
    throw new Error("Not enough stock available");
  }

  await tx.variant.update({
    where: { id: variantId },
    data: {
      reservedQuantity: { increment: quantity },
    },
  });
}

/**
 * Release reserved stock (cart removal / expiry)
 */
export async function releaseStock(tx, variantId, quantity) {
  await tx.variant.update({
    where: { id: variantId },
    data: {
      reservedQuantity: { decrement: quantity },
    },
  });
}

/**
 * Finalize stock on checkout
 */
export async function deductStock(tx, variantId, quantity) {
  await tx.variant.update({
    where: { id: variantId },
    data: {
      stockQuantity: { decrement: quantity },
      reservedQuantity: { decrement: quantity },
    },
  });
}
