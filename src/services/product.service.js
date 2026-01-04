import prisma from "../prisma.js";

export const create = (data) =>
  prisma.product.create({ data });

export const findAll = () =>
  prisma.product.findMany({ include: { variants: true } });

export const update = (id, data) =>
  prisma.product.update({ where: { id }, data });

export const remove = (id) =>
  prisma.product.delete({ where: { id } });
