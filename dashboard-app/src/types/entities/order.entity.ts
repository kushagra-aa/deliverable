export type OrderStatusEnum =
  | "CREATED"
  | "ACCEPTED"
  | "PICKED_UP"
  | "ON_THE_WAY"
  | "DELIVERED";

export type OrderType = {
  id: number;
  pickup_address: string;
  drop_address: string;
  customer_name: string;
  phone: string;
  weight: number;
  notes: string;
  cost: number;
  status: OrderStatusEnum;
  created_at: string;
  updated_at: string;
  business: number;
  driver: number;
};
