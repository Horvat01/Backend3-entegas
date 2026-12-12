import {
    getMockUsersService,
    getMockRidersService,
    getMockOrdersService,
    getMockDeliveriesService,
    seedMockDataService
} from "../services/mock.service.js";

const getQuantity = (req, res) => {
    const qty = Number(req.query.qty ?? 5);

    if (!Number.isInteger(qty) || qty < 1 || qty > 100) {
        res.status(400).json({
            status: "error",
            message: "La cantidad debe ser un número entero entre 1 y 100"
        });
        return null;
    }

    return qty;
};

export const getMockUsers = (req, res) => {
    const qty = getQuantity(req, res);
    if (qty === null) return;

    const users = getMockUsersService(qty);

    res.status(200).json({
        status: "success",
        payload: users
    });
};

export const getMockRiders = (req, res) => {
    const qty = getQuantity(req, res);
    if (qty === null) return;

    const riders = getMockRidersService(qty);

    res.status(200).json({
        status: "success",
        payload: riders
    });
};

export const getMockOrders = (req, res) => {
    const qty = getQuantity(req, res);
    if (qty === null) return;

    const orders = getMockOrdersService(qty);

    res.status(200).json({
        status: "success",
        payload: orders
    });
};

export const getMockDeliveries = (req, res) => {
    const qty = getQuantity(req, res);
    if (qty === null) return;

    const deliveries = getMockDeliveriesService(qty);

    res.status(200).json({
        status: "success",
        payload: deliveries
    });
};

export const seedMockData = async (req, res) => {
    const qty = Number(req.query.qty ?? 5);

    if (!Number.isInteger(qty) || qty < 1 || qty > 100) {
        return res.status(400).json({
            status: "error",
            message: "La cantidad debe ser un número entero entre 1 y 100"
        });
    }

    try {
        const result = await seedMockDataService(qty);

        return res.status(201).json({
            status: "success",
            message: "Datos de prueba insertados correctamente",
            payload: result
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Error al insertar los datos de prueba",
            detail: error.message
        });
    }
};
