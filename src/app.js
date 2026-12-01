import express from "express";
import productRoutes from "./routes/product.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "API ShipNow funcionando correctamente"
    });
});

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);

export default app;
