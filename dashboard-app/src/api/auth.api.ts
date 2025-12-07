import type {
  LoginResponseType,
  UserResponseType,
} from "@/types/entities/user.entity";
import { APIClient } from ".";

const api = new APIClient("http://localhost:8000");

export async function login(payload: { username: string; password: string }) {
  const res = await api.post<LoginResponseType>("/auth/login/", payload);
  if (!["BUSINESS", "DRIVER"].includes(res.user.role)) {
    res.user.role = "ADMIN";
  }
  localStorage.setItem("access", res.access);
  localStorage.setItem("refresh", res.refresh);
  localStorage.setItem("user", JSON.stringify(res.user));
  return res.user;
}

export function getUser(): UserResponseType | null {
  const data = localStorage.getItem("user");
  return data ? JSON.parse(data) : null;
}

export function logout() {
  localStorage.clear();
  window.location.href = "/";
}
