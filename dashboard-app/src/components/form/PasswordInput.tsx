import { Eye, EyeOff } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

type InputPropsType = {
  id: string;
  name: string;
  value: string;
  onBlur: () => void;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export default function PasswordInput({
  className,
  ...props
}: InputPropsType & { className?: string; placeholder?: string }) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className={`relative`}>
      <Input
        className={`${className} pr-11`}
        type={showPassword ? "text" : "password"}
        {...props}
      />
      <Button
        onClick={() => setShowPassword((s) => !s)}
        type="button"
        className={`absolute top-0 right-0 rounded-l-none!`}
        title={showPassword ? "Hide Password" : "Show Password"}
      >
        {showPassword ? <EyeOff /> : <Eye />}
      </Button>
    </div>
  );
}
