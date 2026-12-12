import { faker } from "@faker-js/faker";
import bcrypt from "bcryptjs";
import {
    USER_ROLES,
    ORDER_STATUS,
    ORDER_PRIORITY,
    DELIVERY_STATUS
} from "../constants/index.js";
import {
    insertMockUsers,
    insertMockOrders,
    insertMockDeliveries
} from "../repositories/mock.repository.js";

const generateUser = (role) => ({
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email().toLowerCase(),
    password: "ShipNow123!",
    role
});

export const generateMockUsers = (qty) =>
    Array.from({ length: qty }, () => generateUser(USER_ROLES.USER));

export const generateMockRiders = (qty) =>
    Array.from({ length: qty }, () => generateUser(USER_ROLES.RIDER));

export const generateMockOrders = (qty, users) =>
    Array.from({ length: qty }, () => ({
        user: faker.helpers.arrayElement(users)._id,
        address: faker.location.streetAddress(),
        total: faker.number.int({ min: 500, max: 15000 }),
        status: faker.helpers.arrayElement(Object.values(ORDER_STATUS)),
        priority: faker.helpers.arrayElement(Object.values(ORDER_PRIORITY))
    }));

export const generateMockDeliveries = (qty, orders, riders) =>
    Array.from({ length: qty }, () => {
        const status = faker.helpers.arrayElement(
            Object.values(DELIVERY_STATUS)
        );

        const estimatedDelivery = status === DELIVERY_STATUS.DELIVERED
            ? faker.date.recent({ days: 5 })
            : faker.date.soon({ days: 5 });

        return {
            order: faker.helpers.arrayElement(orders)._id,
            rider: faker.helpers.arrayElement(riders)._id,
            status,
            estimatedDelivery,
            deliveredAt: status === DELIVERY_STATUS.DELIVERED
                ? estimatedDelivery
                : null
        };
    });

export const getMockUsersService = (qty) =>
    generateMockUsers(qty).map(({ password, ...user }) => user);

export const getMockRidersService = (qty) =>
    generateMockRiders(qty).map(({ password, ...rider }) => rider);

export const getMockOrdersService = (qty) => {
    const users = generateMockUsers(1).map((user) => ({
        ...user,
        _id: faker.database.mongodbObjectId()
    }));

    return generateMockOrders(qty, users);
};

export const getMockDeliveriesService = (qty) => {
    const orders = Array.from({ length: qty }, () => ({
        _id: faker.database.mongodbObjectId()
    }));

    const riders = generateMockRiders(1).map((rider) => ({
        ...rider,
        _id: faker.database.mongodbObjectId()
    }));

    return generateMockDeliveries(qty, orders, riders);
};

export const seedMockDataService = async (qty) => {
    const users = generateMockUsers(qty);
    const riders = generateMockRiders(qty);

    const usersWithHashedPasswords = await Promise.all(
        [...users, ...riders].map(async (user) => ({
            ...user,
            password: await bcrypt.hash(user.password, 10)
        }))
    );

    const insertedUsers = await insertMockUsers(usersWithHashedPasswords);

    const clients = insertedUsers.filter(
        (user) => user.role === USER_ROLES.USER
    );

    const insertedRiders = insertedUsers.filter(
        (user) => user.role === USER_ROLES.RIDER
    );

    const orders = generateMockOrders(qty, clients);
    const insertedOrders = await insertMockOrders(orders);

    const deliveries = generateMockDeliveries(
        qty,
        insertedOrders,
        insertedRiders
    );

    const insertedDeliveries = await insertMockDeliveries(deliveries);

    return {
        users: clients.length,
        riders: insertedRiders.length,
        orders: insertedOrders.length,
        deliveries: insertedDeliveries.length
    };
};
