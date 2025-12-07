import { login } from "@/api/auth.api";
import PasswordInput from "@/components/form/PasswordInput";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { loginSchema } from "@/lib/schemas";
import { USER_LANDING_PAGES } from "@/router";
import { useForm } from "@tanstack/react-form";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

export default function LoginPage() {
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const form = useForm({
    defaultValues: { username: "", password: "" },
    onSubmit: async ({ value }) => {
      setIsLoading(true);
      setFormError(null);
      const user = await login(value);
      if (typeof user === "string") setFormError(user);
      else navigate(USER_LANDING_PAGES[user.role]);
      setIsLoading(false);
    },
    validators: { onChange: loginSchema },
  });

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-[380px] p-4">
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
                {field.state.meta.errors.length > 0 && (
                  <p className={"text-red-500"}>
                    {field.state.meta.errors.map((e) => e?.message).join(", ")}
                  </p>
                )}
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
                {field.state.meta.errors.length > 0 && (
                  <p className={"text-red-500"}>
                    {field.state.meta.errors.map((e) => e?.message).join(", ")}
                  </p>
                )}
              </>
            )}
          </form.Field>
          {formError && <p className={"text-red-500"}>{formError}</p>}
          <Button disabled={isLoading} type="submit" className="w-full mt-4">
            {isLoading ? "Loading..." : "Login"}
          </Button>
        </form>
        <p>
          Don't have an Account? <Link to={"/register"}>Signup</Link>
        </p>
      </Card>
    </div>
  );
}
