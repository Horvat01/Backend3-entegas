import Product from "../models/product.model.js";
import { PRODUCT_STATUS } from "../constants/index.js";

class ProductRepository {

    async getAll() {
        return await Product.find(
            { status: { $ne: PRODUCT_STATUS.OUT_OF_STOCK } },
            { name: 1, description: 1, price: 1, stock: 1, status: 1 }
        ).sort({ createdAt: -1 });
    }

    async getById(id) {
        return await Product.findById(id);
    }

    async create(productData) {
        const product = new Product(productData);
        return await product.save();
    }

    async update(id, productData) {
        return await Product.findByIdAndUpdate(
            id,
            productData,
            { new: true, runValidators: true }
        );
    }

    async delete(id) {
        return await Product.findByIdAndDelete(id);
    }
}

export default new ProductRepository();
