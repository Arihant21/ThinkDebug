import express from "express";
import { createProduct } from "../Controllers/productController";
import {protect} from "../Middleware/authMiddleware.js";
import {allowRoles} from "../Middleware/roleMiddleware.js";
import uploads from "../Utils/Multer.js";

const router = express.Router();

router.post("/createproduct", protect, allowRoles("seller", "admin"), uploads.array("image", 5), createProduct);

export default router;