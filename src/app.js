import express from "express";
import categoryRoutes from "./routes/category.routes.js";
import productRoutes from "./routes/product.routes.js";
import variantRoutes from "./routes/variant.routes.js";
import cartRoutes from "./routes/cart.routes.js";

const app = express();
app.use(express.json());

// Routes
app.use("/categories", categoryRoutes);
app.use("/products", productRoutes);
app.use("/variants", variantRoutes);
app.use("/cart", cartRoutes);


// Health check
app.get("/health", (_, res) => res.json({ status: "ok" }));

export default app;
