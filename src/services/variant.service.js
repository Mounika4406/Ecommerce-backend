import prisma from "../prisma.js";

export const create = (data) =>
  prisma.variant.create({ data });

export const findAll = () =>
  prisma.variant.findMany({ include: { product: true } });

export const update = (id, data) =>
  prisma.variant.update({ where: { id }, data });

export const remove = (id) =>
  prisma.variant.delete({ where: { id } });
