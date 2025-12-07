import type { OrderInput } from "@/lib/schemas";
import type { OrderStatusEnum, OrderType } from "@/types/entities/order.entity";
import { APIClient } from ".";

const api = new APIClient(import.meta.env.VITE_API_URL || "http://localhost:8000");

export async function createOrder(data: OrderInput) {
  const res = await api.post<OrderType>("/orders/", data);
  return res;
}
export async function acceptOrder(id: number) {
  const res = await api.post<OrderType>(`/orders/${id}/accept/`);
  return res;
}

export async function changeOrderStatus(id: number) {
  const res = await api.post<OrderType>(`/orders/${id}/next_status/`);
  return res;
}

export async function getOrders(status?: OrderStatusEnum, available?: string) {
  const params = new URLSearchParams();

  if (status) params.append("status", status);
  if (available) params.append("available", available);

  const url = `/orders?${params.toString()}`;

  const res = await api.get<OrderType[]>(url);
  return res;
}
