import { logout } from "@/api/auth.api";

export default function AdminLanding() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <p>Welcome Admin! View platform stats & orders here.</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
