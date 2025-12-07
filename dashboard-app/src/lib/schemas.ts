import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(2),
  password: z.string().min(2),
});

export const registerSchema = z.object({
  username: z.string().min(2),
  password: z.string().min(2),
  role: z.enum(["BUSINESS", "DRIVER"]),
});

export const OrderSchema = z.object({
  pickup_address: z.string().min(3, "Pickup is required"),
  drop_address: z.string().min(3, "Drop is required"),
  customer_name: z.string().min(2, "Customer name required"),
  phone: z.string().min(10, "Valid phone required"),
  weight: z.number().positive("Weight must be > 0"),
  notes: z.string().optional(),
});

export type OrderInput = z.infer<typeof OrderSchema>;
