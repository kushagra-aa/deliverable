import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../queryClient";

// ShadCN UI
import { createOrder } from "@/api/orders.api";
import { OrderSchema } from "@/lib/schemas";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";

export default function AddOrder() {
  const navigate = useNavigate();

  // Mutation
  const mutation = useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      navigate("/business");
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

  return (
    <div className="flex justify-center items-center py-10">
      <Card className="p-6 w-full max-w-lg space-y-4">
        <h1 className="text-xl font-semibold">Create Delivery Order</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <form.Field name="pickup_address">
            {(field) => (
              <>
                <label htmlFor={field.name} className="inline-block mb-2">
                  Pickup Address
                </label>
                <Input
                  placeholder="Pickup Address"
                  className="mb-3"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors.length > 0 && (
                  <p className={"text-red-500"}>
                    {field.state.meta.errors.map((e) => e?.message).join(", ")}
                  </p>
                )}
              </>
            )}
          </form.Field>
          <form.Field name="drop_address">
            {(field) => (
              <>
                <label htmlFor={field.name} className="inline-block mb-2">
                  Drop Address
                </label>
                <Input
                  placeholder="Drop Address"
                  className="mb-3"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors.length > 0 && (
                  <p className={"text-red-500"}>
                    {field.state.meta.errors.map((e) => e?.message).join(", ")}
                  </p>
                )}
              </>
            )}
          </form.Field>
          <form.Field name="customer_name">
            {(field) => (
              <>
                <label htmlFor={field.name} className="inline-block mb-2">
                  Customer Name
                </label>
                <Input
                  placeholder="Customer Name"
                  className="mb-3"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors.length > 0 && (
                  <p className={"text-red-500"}>
                    {field.state.meta.errors.map((e) => e?.message).join(", ")}
                  </p>
                )}
              </>
            )}
          </form.Field>
          <form.Field name="phone">
            {(field) => (
              <>
                <label htmlFor={field.name} className="inline-block mb-2">
                  Customer Phone No.
                </label>
                <Input
                  placeholder="Customer Phone No."
                  className="mb-3"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors.length > 0 && (
                  <p className={"text-red-500"}>
                    {field.state.meta.errors.map((e) => e?.message).join(", ")}
                  </p>
                )}
              </>
            )}
          </form.Field>
          <form.Field name="weight">
            {(field) => (
              <>
                <label htmlFor={field.name} className="inline-block mb-2">
                  Order Weight
                </label>
                <Input
                  placeholder="Order Weight"
                  className="mb-3"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) =>
                    field.handleChange(
                      !Number.isNaN(Number(e.target.value))
                        ? Number(e.target.value)
                        : 0
                    )
                  }
                />
                {field.state.meta.errors.length > 0 && (
                  <p className={"text-red-500"}>
                    {field.state.meta.errors.map((e) => e?.message).join(", ")}
                  </p>
                )}
              </>
            )}
          </form.Field>
          <Button
            type="submit"
            disabled={mutation.isPending}
            className="w-full"
          >
            {mutation.isPending ? "Creating..." : "Create Order"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
