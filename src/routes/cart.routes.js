import { Router } from "express";
import { addItem } from "../controllers/cart.controller.js";
import { removeItem } from "../controllers/cart.controller.js";
import { checkout } from "../controllers/cart.controller.js";

const router = Router();

router.post("/items", addItem);
router.delete("/items/:id", removeItem);
router.post("/checkout", checkout);

export default router;
