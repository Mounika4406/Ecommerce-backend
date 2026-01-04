import prisma from "../prisma.js";

export const calculatePrice = async ({
  productId,
  variantId,
  quantity,
  userTier,
}) => {
  const variant = await prisma.variant.findUnique({
    where: { id: variantId },
    include: { product: true },
  });

  if (!variant) {
    throw new Error("Variant not found");
  }

  let price =
    Number(variant.product.basePrice) +
    Number(variant.priceAdjustment || 0);

  const discounts = [];

  // Bulk discount
  if (quantity >= 10) {
    price *= 0.9;
    discounts.push({ type: "BULK", value: "10%" });
  }

  // User tier discount
  if (userTier === "GOLD") {
    price *= 0.95;
    discounts.push({ type: "USER", value: "5%" });
  }

  return {
    finalUnitPrice: Math.round(price),
    discounts,
  };
};
