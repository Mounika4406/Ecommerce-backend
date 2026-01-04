import * as service from "../services/product.service.js";

export const createProduct = async (req, res) => {
  const product = await service.create(req.body);
  res.status(201).json(product);
};

export const getProducts = async (_, res) => {
  res.json(await service.findAll());
};

export const updateProduct = async (req, res) => {
  res.json(await service.update(+req.params.id, req.body));
};

export const deleteProduct = async (req, res) => {
  await service.remove(+req.params.id);
  res.status(204).send();
};
