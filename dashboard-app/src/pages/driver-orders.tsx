import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/hooks/useAuth";
import { useOrders, useUpdateOrderStatus } from "@/hooks/useOrders";
import { format } from "date-fns";
import { Link } from "react-router";
import { Card } from "../components/ui/card";

export default function DriversOrders() {
  const { user } = useAuth();
  const { orders, isLoading, isError } = useOrders({
    keys: [user!.id, "mine"],
  });
  const { updateOrderStatus, isPending } = useUpdateOrderStatus();

  const selectOrder = (id: number) => {
    updateOrderStatus(id);
  };

  if (isLoading) return <p className="p-6">Loading Orders...</p>;
  if (isError || !orders)
    return <p className="p-6 text-red-500">Failed to load orders</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4 p-4">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-wrap">
          My Orders
        </h1>
        <Link to={"/rider"}>
          <Button>New Orders</Button>
        </Link>
      </div>
      <div className="overflow-scroll max-w-[100vw] p-4">
        {!orders.length && (
          <Card className="p-1 border-0 sm:border sm:p-4 overflow-scroll">
            <p>No orders available. Pick Orders...</p>
          </Card>
        )}
        {orders.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Status</TableHead>
                <TableHead>Pickup</TableHead>
                <TableHead>Drop</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((o) => (
                <TableRow key={o.id}>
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
                  <TableCell className="font-medium">
                    {o.pickup_address}
                  </TableCell>
                  <TableCell className="font-medium">
                    {o.drop_address}
                  </TableCell>
                  <TableCell>₹{o.cost}</TableCell>
                  <TableCell>{format(o.created_at, "PPPP")}</TableCell>
                  <TableCell>
                    <Button className="" onClick={() => selectOrder(o.id)}>
                      {isPending ? "Updating..." : "Update"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
