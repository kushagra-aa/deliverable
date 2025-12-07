import { Outlet } from "react-router";
import { Toaster } from "sonner";

export function MainLayout() {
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
      </main>
    </>
  );
}
