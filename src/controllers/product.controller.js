import productService from "../services/product.service.js";

class ProductController {

    async getAll(req, res) {
        try {
            const products = await productService.getAllProducts();

            return res.status(200).json({
                status: "success",
                payload: products
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: error.message
            });
        }
    }

    async getById(req, res) {
        try {
            const { id } = req.params;
            const product = await productService.getProductById(id);

            return res.status(200).json({
                status: "success",
                payload: product
            });
        } catch (error) {
            const statusCode = error.message === "Producto no encontrado" ? 404 : 500;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }

    async create(req, res) {
        try {
            const product = await productService.createProduct(req.body);

            return res.status(201).json({
                status: "success",
                message: "Producto creado correctamente",
                payload: product
            });
        } catch (error) {
            return res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;
            const product = await productService.updateProduct(id, req.body);

            return res.status(200).json({
                status: "success",
                message: "Producto actualizado correctamente",
                payload: product
            });
        } catch (error) {
            const statusCode = error.message === "Producto no encontrado" ? 404 : 400;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params;
            await productService.deleteProduct(id);

            return res.status(200).json({
                status: "success",
                message: "Producto eliminado correctamente"
            });
        } catch (error) {
            const statusCode = error.message === "Producto no encontrado" ? 404 : 400;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }
}

export default new ProductController();
