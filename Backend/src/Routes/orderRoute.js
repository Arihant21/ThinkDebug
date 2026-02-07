import express from "express";
import {placeOrder} from "../Controllers/orderController.js";
import {protect} from "../Middleware/authMiddleware.js";
import {allowRoles} from "../Middleware/roleMiddleware.js";

const router = express.Router();

router.post("/placeorder", protect, allowRoles("customer"), placeOrder);

export default router;