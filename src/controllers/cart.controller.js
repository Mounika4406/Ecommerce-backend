import * as service from "../services/cart.service.js";
import * as cartService from "../services/cart.service.js";
export const addItem = async (req, res) => {
  try {
    const item = await service.addItem(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const removeItem = async (req, res) => {
  try {
    const itemId = Number(req.params.id);

    const result = await cartService.removeItem(itemId);

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const checkout = async (req, res) => {
  try {
    const { userId } = req.body;

    const order = await cartService.checkout(userId);

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

