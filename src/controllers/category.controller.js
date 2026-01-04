import * as service from "../services/category.service.js";

export const createCategory = async (req, res) => {
  const category = await service.create(req.body);
  res.status(201).json(category);
};

export const getCategories = async (_, res) => {
  const categories = await service.findAll();
  res.json(categories);
};

export const updateCategory = async (req, res) => {
  const category = await service.update(+req.params.id, req.body);
  res.json(category);
};

export const deleteCategory = async (req, res) => {
  await service.remove(+req.params.id);
  res.status(204).send();
};
