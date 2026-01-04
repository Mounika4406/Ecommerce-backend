import { Router } from "express";
import * as controller from "../controllers/variant.controller.js";

const router = Router();

router.post("/", controller.createVariant);
router.get("/", controller.getVariants);
router.put("/:id", controller.updateVariant);
router.delete("/:id", controller.deleteVariant);

export default router;
