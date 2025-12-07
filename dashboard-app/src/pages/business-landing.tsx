import { logout } from "@/api/auth.api";

export default function BusinessLanding() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Business Dashboard</h1>
      <p>Create and track orders from here.</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
