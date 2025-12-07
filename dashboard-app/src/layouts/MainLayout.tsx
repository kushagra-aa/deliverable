import { Outlet } from "react-router";

export function MainLayout() {
  return (
    <>
      {/* <NavBar /> */}
      <main
        style={{
          padding: "1rem",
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
