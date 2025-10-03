import { Request, Response } from "express";
import orderService from "../services/order.service";

export const getAllOrders = async (_req: Request, res: Response) => {
  try {
    const orders = await orderService.getAllOrder();
    if (!orders || orders.length === 0) {
      return res.status(404).send({ message: "ไม่พบคำสั่งซื้อ" });
    }
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).send({ message: "ไม่สามารถเรียกดูคำสั่งซื้อได้" });
  }
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { products, status } = req.body;
    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).send({ message: "กรุณากรอกข้อมูลสินค้า" });
    }
    if (status === ""){
        return res.status(400).send({ message: "กรุณาระบุสถานะคำสั่งซื้อ" });
    }
    const validStatuses = ["PENDING", "SHIPPED", "DELIVERED", "CANCELED"];
    if (status && status != "" && !validStatuses.includes(status)) {
      return res.status(400).send({ message: "สถานะคำสั่งซื้อไม่ถูกต้อง" });
    }
    const order = await orderService.createOrder(products, status);
    return res.status(201).json(order);
  } catch (error) {
    return res.status(500).send({ message: error || "ไม่สามารถสร้างคำสั่งซื้อใหม่ได้" });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await orderService.getOrderById(id);
    if (!order) {
      return res.status(404).send({ message: "ไม่พบคำสั่งซื้อในระบบ" });
    }
    return res.status(200).json(order);
  } catch (error) {
    return res.status(500).send({ message: "ไม่สามารถเรียกดูคำสั่งซื้อได้" });
  }
};

export const updateOrderProducts = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { products } = req.body;
    if (!id) {
      return res.status(400).send({ message: "กรุณาระบุ ID คำสั่งซื้อ" });
    }
    const existingOrder = await orderService.getOrderById(id);
    if (!existingOrder) {
      return res.status(404).send({ message: "ไม่พบคำสั่งซื้อในระบบ" });
    }
    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).send({ message: "กรุณากรอกข้อมูลสินค้า" });
    }
    if (JSON.stringify(existingOrder.products) === JSON.stringify(products)) {
      return res.status(400).send({ message: "ข้อมูลสินค้าไม่เปลี่ยนแปลง" });
    }
    const updatedOrder = await orderService.updateOrderProducts(id, products);
    return res.status(200).json(updatedOrder);
  } catch (error) {
    return res.status(500).send({ message: "ไม่สามารถอัปเดตคำสั่งซื้อได้" });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!id) {
      return res.status(400).send({ message: "กรุณาระบุ ID คำสั่งซื้อ" });
    }
    const exsitingStatus = await orderService.getOrderById(id);
    if (!exsitingStatus) {
      return res.status(404).send({ message: "ไม่พบคำสั่งซื้อในระบบ" });
    }
    if (exsitingStatus.status === status) {
      return res.status(400).send({ message: "สถานะคำสั่งซื้อไม่เปลี่ยนแปลง" });
    }
    if (!status || status === "") {
      return res.status(400).send({ message: "กรุณาระบุสถานะคำสั่งซื้อ" });
    }
    const validStatuses = ["PENDING", "SHIPPED", "DELIVERED", "CANCELED"];
    if (!validStatuses.includes(status)) {
      return res.status(400).send({ message: "สถานะคำสั่งซื้อไม่ถูกต้อง" });
    }

    const updatedOrder = await orderService.updateOrderStatus(id, status);
    return res.status(200).json(updatedOrder);
  } catch (error) {
    console.error("Update Order Status Error:", error);
    return res
      .status(500)
      .send({ message: "ไม่สามารถอัปเดตสถานะคำสั่งซื้อได้" });
  }
};

export const deleteOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).send({ message: "กรุณาระบุ ID คำสั่งซื้อ" });
    }
    const existingOrder = await orderService.getOrderById(id);
    if (!existingOrder) {
      return res.status(404).send({ message: "ไม่พบคำสั่งซื้อในระบบ" });
    }
    await orderService.deleteOrderById(id);
    return res.status(200).send({ message: `ลบคำสั่งซื้อสำเร็จ` });
  } catch (error) {
    res.status(500).send({ message: "ไม่สามารถลบคำสั่งซื้อได้" });
  }
};
