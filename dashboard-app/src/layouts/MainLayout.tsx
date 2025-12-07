import { logout } from "@/api/auth.api";
import { Button } from "@/components/ui/button";
import { LogOutIcon } from "lucide-react";
import { Outlet } from "react-router";
import { Toaster } from "sonner";

export function MainLayout() {
  const handleLogout = async () => {
    logout();
  };

  return (
    <>
      {/* <NavBar /> */}
      <Toaster closeButton />
      <main
        style={{
          display: "grid",
          placeItems: "center",
          width: "100vw",
        }}
      >
        <Outlet /> {/* child routes render here */}
        <Button
          className="absolute bottom-10 md:bottom-20 right-10 md:right-20"
          title="Logout"
          onClick={handleLogout}
        >
          <LogOutIcon />
        </Button>
      </main>
    </>
  );
}
