import type {
  LoginResponseType,
  UserResponseType,
  UserRoleEnum,
} from "@/types/entities/user.entity";
import { APIClient, ApiError } from ".";

const api = new APIClient(import.meta.env.VITE_API_URL || "http://localhost:8000");

export async function login(payload: { username: string; password: string }) {
  try {
    const res = await api.post<LoginResponseType>("/auth/login/", payload);
    if (!["BUSINESS", "DRIVER"].includes(res.user.role)) {
      res.user.role = "ADMIN";
    }
    localStorage.setItem("access", res.access);
    localStorage.setItem("refresh", res.refresh);
    localStorage.setItem("user", JSON.stringify(res.user));
    return res.user;
  } catch (e) {
    const err = e as ApiError;
    return (err.data?.detail as unknown as string) || err.message;
  }
}

export async function register(payload: {
  username: string;
  password: string;
  role: UserRoleEnum;
}) {
  try {
    const res = await api.post<LoginResponseType>("/auth/register/", payload);
    return res.user;
  } catch (e) {
    const err = e as ApiError;
    return (err.data?.detail as unknown as string) || err.message;
  }
}

export async function getMe(): Promise<UserResponseType | null> {
  const res = await api.get<UserResponseType>("/users/me");
  return res || null;
}
export function getUser(): UserResponseType | null {
  const data = localStorage.getItem("user");
  return data ? JSON.parse(data) : null;
}

export function logout() {
  localStorage.clear();
  window.location.href = "/";
}
