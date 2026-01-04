import cron from "node-cron";
import prisma from "../prisma.js";

cron.schedule("*/5 * * * *", async () => {
  const expiredItems = await prisma.cartItem.findMany({
    where: {
      reservationExpiresAt: {
        lt: new Date(),
      },
    },
  });

  for (const item of expiredItems) {
    await prisma.$transaction([
      prisma.variant.update({
        where: { id: item.variantId },
        data: {
          reservedQuantity: {
            decrement: item.quantity,
          },
        },
      }),
      prisma.cartItem.delete({
        where: { id: item.id },
      }),
    ]);
  }
});
