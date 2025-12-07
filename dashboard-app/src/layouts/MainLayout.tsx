import { Outlet } from "react-router";

export function MainLayout() {
  return (
    <>
      {/* <NavBar /> */}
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
