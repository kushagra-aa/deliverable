import type { ApiError } from "@/api";
import {
  acceptOrder,
  changeOrderStatus,
  createOrder,
  getOrders,
} from "@/api/orders.api";
import { OrderSchema } from "@/lib/schemas";
import { queryClient } from "@/queryClient";
import type { OrderStatusEnum, OrderType } from "@/types/entities/order.entity";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useAuth } from "./useAuth";

const makeKey = (keys?: (string | number)[]) =>
  keys ? ["orders", ...keys] : ["orders"];

export function useOrders({
  keys,
  available,
  status,
}: {
  keys?: (string | number)[];
  status?: OrderStatusEnum;
  available?: "true" | "false";
}) {
  const { data, isLoading, isError } = useQuery<OrderType[]>({
    queryKey: makeKey(keys),
    queryFn: () => getOrders(status, available),
    refetchInterval: 7000, // poll every 7 sec
  });

  return { orders: data, isError, isLoading };
}

export function useAddOrder() {
  const navigate = useNavigate();

  // Mutation
  const mutation = useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: makeKey() });
      navigate("/business");
      toast.success("Placed Order");
    },
    onError: (e) => {
      const err = e as ApiError;
      toast.error(
        err.data?.details ||
          err.data?.error ||
          err.message ||
          "Something Went Wrong!"
      );
    },
  });

  // TanStack Form
  const form = useForm({
    defaultValues: {
      pickup_address: "",
      drop_address: "",
      customer_name: "",
      phone: "",
      weight: 0,
    },
    validators: { onChange: OrderSchema },
    onSubmit: ({ value }) => mutation.mutate(value),
  });

  return { form, isPending: mutation.isPending };
}

export function useAcceptOrder() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Mutation
  const mutation = useMutation({
    mutationFn: acceptOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: makeKey([user!.id]) });
      navigate("/rider/my-orders");
      toast.success("Accepted Order");
    },
    onError: (e) => {
      const err = e as ApiError;
      toast.error(
        err.data?.details ||
          err.data?.error ||
          err.message ||
          "Something Went Wrong!"
      );
    },
  });
  const pickOrder = (id: number) => mutation.mutate(id);
  return { pickOrder, isPending: mutation.isPending };
}

export function useUpdateOrderStatus() {
  const { user } = useAuth();

  // Mutation
  const mutation = useMutation({
    mutationFn: changeOrderStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: makeKey([user!.id, "mine"]),
      });
      toast.success("Updated Order");
    },
    onError: (e) => {
      const err = e as ApiError;
      toast.error(
        err.data?.details ||
          err.data?.error ||
          err.message ||
          "Something Went Wrong!"
      );
    },
  });
  const updateOrderStatus = (id: number) => mutation.mutate(id);
  return { updateOrderStatus, isPending: mutation.isPending };
}
