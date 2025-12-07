import { useAuth } from "@/hooks/useAuth";
import { USER_LANDING_PAGES } from "@/router";
import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";

export function AuthLayout() {
  const { user, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (
      isLoggedIn &&
      user &&
      ["/login", "/register"].includes(location.pathname)
    ) {
      navigate(location?.state?.from || USER_LANDING_PAGES[user.role]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, isLoggedIn, location]);

  return (
    <>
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
