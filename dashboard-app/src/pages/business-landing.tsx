import { getOrders } from "@/api/orders.api";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { OrderType } from "@/types/entities/order.entity";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { useMemo } from "react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export default function BusinessOrders() {
  const { data, isLoading, isError } = useQuery<OrderType[]>({
    queryKey: ["orders"],
    queryFn: () => getOrders(),
    refetchInterval: 7000, // poll every 7 sec
  });

  const orders = data;

  const totalAmount = useMemo(
    () => orders?.reduce((p, c) => p + c.cost, 0),
    [orders]
  );

  if (isLoading) return <p className="p-6">Loading Orders...</p>;
  if (isError || !orders)
    return <p className="p-6 text-red-500">Failed to load orders</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4 p-4">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-wrap">
          Delivery Orders
        </h1>
        <Link to="/business/add-order">
          <Button>Create Order</Button>
        </Link>
      </div>
      <div className="overflow-scroll max-w-[100vw] p-4">
        {!orders.length && (
          <Card className="p-1 border-0 sm:border sm:p-4 overflow-scroll">
            <p>No orders yet. Create your first one!</p>
          </Card>
        )}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pickup</TableHead>
              <TableHead>Drop</TableHead>
              <TableHead>Cost</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((o) => (
              <TableRow key={o.id}>
                <TableCell className="font-medium">
                  {o.pickup_address}
                </TableCell>
                <TableCell className="font-medium">{o.drop_address}</TableCell>
                <TableCell>₹{o.cost}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      {
                        CREATED: "bg-gray-200 text-gray-900",
                        ACCEPTED: "bg-yellow-200 text-yellow-900",
                        PICKED_UP: "bg-blue-200 text-blue-900",
                        ON_THE_WAY: "bg-indigo-200 text-indigo-900",
                        DELIVERED: "bg-green-200 text-green-900",
                      }[o.status]
                    }`}
                  >
                    {o.status.replace("_", " ")}
                  </span>
                </TableCell>
                <TableCell>{format(o.created_at, "PPPP")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4}>Total Orders</TableCell>
              <TableCell className="text-right">{orders.length}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={4}>Total Amount</TableCell>
              <TableCell className="text-right">{totalAmount}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  );
}
