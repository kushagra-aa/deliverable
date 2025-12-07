import { login } from "@/api/auth.api";
import PasswordInput from "@/components/form/PasswordInput";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { USER_LANDING_PAGES } from "@/router";
import { useForm } from "@tanstack/react-form";
import { useNavigate } from "react-router";
import { z } from "zod";

const schema = z.object({
  username: z.string().min(2),
  password: z.string().min(2),
});

export default function LoginPage() {
  const navigate = useNavigate();
  const form = useForm({
    defaultValues: { username: "", password: "" },
    onSubmit: async ({ value }) => {
      const user = await login(value);
      navigate(USER_LANDING_PAGES[user.role]);
    },
    validators: { onChange: schema },
  });

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-[380px] p-4 space-y-4">
        <h2 className="text-2xl font-bold">Deliverables Login</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <form.Field name="username">
            {(field) => (
              <>
                <label htmlFor={field.name} className="inline-block mb-2">
                  Username
                </label>
                <Input
                  placeholder="Username"
                  className="mb-3"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </>
            )}
          </form.Field>
          <form.Field name="password">
            {(field) => (
              <>
                <label htmlFor={field.name} className="inline-block mb-2">
                  Password
                </label>
                <PasswordInput
                  placeholder="Password"
                  className="mb-3"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </>
            )}
          </form.Field>
          <Button type="submit" className="w-full">
            Login
          </Button>
        </form>
      </Card>
    </div>
  );
}
