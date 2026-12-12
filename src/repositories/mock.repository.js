import User from "../models/user.model.js";
import Order from "../models/order.model.js";
import Delivery from "../models/delivery.model.js";

export const insertMockUsers = async (users) => {
    return await User.insertMany(users);
};

export const insertMockOrders = async (orders) => {
    return await Order.insertMany(orders);
};

export const insertMockDeliveries = async (deliveries) => {
    return await Delivery.insertMany(deliveries);
};
