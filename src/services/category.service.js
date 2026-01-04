import prisma from "../prisma.js";

export const create = (data) =>
  prisma.category.create({ data });

export const findAll = () =>
  prisma.category.findMany({ include: { children: true } });

export const update = (id, data) =>
  prisma.category.update({ where: { id }, data });

export const remove = (id) =>
  prisma.category.delete({ where: { id } });
