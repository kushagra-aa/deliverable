import { register } from "@/api/auth.api";
import PasswordInput from "@/components/form/PasswordInput";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { registerSchema } from "@/lib/schemas";
import { USER_LANDING_PAGES } from "@/router";
import type { UserRoleEnum } from "@/types/entities/user.entity";
import { useForm } from "@tanstack/react-form";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

export default function RegisterPage() {
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const form = useForm({
    defaultValues: { username: "", password: "", role: "DRIVER" },
    onSubmit: async ({ value }) => {
      setIsLoading(true);
      setFormError(null);
      const user = await register({
        ...value,
        role: value.role as UserRoleEnum,
      });
      if (typeof user === "string") setFormError(user);
      else navigate(USER_LANDING_PAGES[user.role]);
      setIsLoading(false);
    },
    validators: { onChange: registerSchema },
  });

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-[380px] p-4">
        <h2 className="text-2xl font-bold">New Account</h2>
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
          <form.Field name="role">
            {(field) => (
              <>
                <label htmlFor={field.name} className="inline-block mb-2">
                  Select Role
                </label>
                <select
                  className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body mb-3"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                >
                  <option value="BUSINESS">Business</option>
                  <option value="DRIVER">Rider</option>
                </select>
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
            {isLoading ? "Loading..." : "Register"}
          </Button>
        </form>
        <p>
          Already have an Account? <Link to={"/login"}>Signin</Link>
        </p>
      </Card>
    </div>
  );
}
