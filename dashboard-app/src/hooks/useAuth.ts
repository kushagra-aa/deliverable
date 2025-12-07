import { getUser } from "@/api/auth.api";

export function useAuth() {
  const user = getUser();
  return {
    isLoggedIn: !!user,
    role: user?.role,
    user,
  };
}
