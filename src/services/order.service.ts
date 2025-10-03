import prisma from "../prisma/client";
import { Prisma } from "@prisma/client";

export const getAllOrder = async () => {
  return await prisma.order.findMany();
};

interface Product {
  name: string;
  price: number;
  quantity: number;
}

export const createOrder = async (
  products: Product[],
  status: "PENDING" | "SHIPPED" | "DELIVERED" | "CANCELED" = "PENDING"
) => {
  const totalamount = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );
  const order = await prisma.order.create({
    data: {
      products: JSON.parse(JSON.stringify(products)),
      totalamount,
      status,
    },
  });
  return order;
};

export const getOrderById = async (id: string) => {
  const order = await prisma.order.findUnique({
    where: { id },
  });
  return order;
};

export const updateOrderProducts = async (id: string, products: Product[]) => {
  const totalamount = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );
  const order = await prisma.order.update({
    where: { id },
    data: { products: JSON.parse(JSON.stringify(products)), totalamount },
  });
  return order;
};

export const updateOrderStatus = async (
  id: string,
  status: "PENDING" | "SHIPPED" | "DELIVERED" | "CANCELED"
) => {
  const order = await prisma.order.update({
    where: { id },
    data: { status },
  });
  return order;
};

export const deleteOrderById = async (id: string) => {
  const order = await prisma.order.delete({
    where: { id },
  });
  return order;
};

export default {
  getAllOrder,
  createOrder,
  getOrderById,
  updateOrderProducts,
  updateOrderStatus,
  deleteOrderById,
};
