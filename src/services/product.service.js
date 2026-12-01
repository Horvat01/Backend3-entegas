import productRepository from "../repositories/product.repository.js";
import { PRODUCT_STATUS } from "../constants/index.js";

class ProductService {

    async getAllProducts() {
        return await productRepository.getAll();
    }

    async getProductById(id) {
        const product = await productRepository.getById(id);

        if (!product) {
            throw new Error("Producto no encontrado");
        }

        return product;
    }

    async createProduct(productData) {
        if (productData.price < 0) {
            throw new Error("El precio no puede ser negativo");
        }

        if (productData.stock < 0) {
            throw new Error("El stock no puede ser negativo");
        }

        if (productData.stock === 0) {
            productData.status = PRODUCT_STATUS.OUT_OF_STOCK;
        } else {
            productData.status = PRODUCT_STATUS.AVAILABLE;
        }

        return await productRepository.create(productData);
    }

    async updateProduct(id, productData) {
        const product = await productRepository.getById(id);

        if (!product) {
            throw new Error("Producto no encontrado");
        }

        if (productData.price !== undefined && productData.price < 0) {
            throw new Error("El precio no puede ser negativo");
        }

        if (productData.stock !== undefined && productData.stock < 0) {
            throw new Error("El stock no puede ser negativo");
        }

        if (productData.stock !== undefined) {
            productData.status = productData.stock === 0
                ? PRODUCT_STATUS.OUT_OF_STOCK
                : PRODUCT_STATUS.AVAILABLE;
        }

        return await productRepository.update(id, productData);
    }

    async deleteProduct(id) {
        const product = await productRepository.getById(id);

        if (!product) {
            throw new Error("Producto no encontrado");
        }

        return await productRepository.delete(id);
    }
}

export default new ProductService();