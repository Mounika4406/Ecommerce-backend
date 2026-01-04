import { Router } from "express";
import * as controller from "../controllers/product.controller.js";

const router = Router();

router.post("/", controller.createProduct);
router.get("/", controller.getProducts);
router.put("/:id", controller.updateProduct);
router.delete("/:id", controller.deleteProduct);

export default router;
