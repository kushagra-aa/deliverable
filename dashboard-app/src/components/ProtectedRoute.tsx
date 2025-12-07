import { useAuth } from "@/hooks/useAuth";
import { USER_LANDING_PAGES } from "@/router";
import type { UserRoleEnum } from "@/types/entities/user.entity";
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";

type ProtectedRouteProps = {
  children: ReactNode;
  roles?: UserRoleEnum[]; // allowed roles
};

export function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
  const { isLoggedIn, user } = useAuth();
  const location = useLocation();

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles && user && !roles.includes(user.role)) {
    // User is logged in but not authorized
    return <Navigate to={USER_LANDING_PAGES[user.role]} replace />; // Redirect to user's default Landing Page
  }

  return <>{children}</>;
}
