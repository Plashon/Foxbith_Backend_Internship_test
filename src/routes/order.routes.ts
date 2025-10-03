import { Router } from "express";
import {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrderById,
  updateOrderProducts,
} from "../controllers/order.controllers";

const router = Router();

router.get("/get-all", getAllOrders);
router.post("/create", createOrder);
router.get("/get/:id", getOrderById);
router.put("/update-products/:id", updateOrderProducts);
router.put("/update-ststus/:id", updateOrderStatus);
router.delete("/delete/:id", deleteOrderById);

export default router;
