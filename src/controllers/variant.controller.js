import * as service from "../services/variant.service.js";

export const createVariant = async (req, res) => {
  res.status(201).json(await service.create(req.body));
};

export const getVariants = async (_, res) => {
  res.json(await service.findAll());
};

export const updateVariant = async (req, res) => {
  res.json(await service.update(+req.params.id, req.body));
};

export const deleteVariant = async (req, res) => {
  await service.remove(+req.params.id);
  res.status(204).send();
};
