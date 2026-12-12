import { Router } from "express";
import {
    getMockUsers,
    getMockRiders,
    getMockOrders,
    getMockDeliveries,
    seedMockData
} from "../controllers/mock.controller.js";

const router = Router();

router.get("/users", getMockUsers);
router.get("/riders", getMockRiders);
router.get("/orders", getMockOrders);
router.get("/deliveries", getMockDeliveries);
router.post("/seed", seedMockData);

export default router;
