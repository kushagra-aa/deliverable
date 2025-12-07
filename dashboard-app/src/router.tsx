import type { UserRoleEnum } from "./types/entities/user.entity";

import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  type RouteObject,
} from "react-router";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AdminLayout } from "./layouts/AdminLayout";
import { AuthLayout } from "./layouts/AuthLayout";
import { PageError } from "./layouts/feedback/PageError";
import { PageLoader } from "./layouts/feedback/PageLoader";
import { MainLayout } from "./layouts/MainLayout";

// Lazy load pages
const LoginPage = lazy(() => import("@/pages/login"));
const RegisterPage = lazy(() => import("@/pages/register"));
const AdminPage = lazy(() => import("@/pages/admin-landing"));
const BusinessPage = lazy(() => import("@/pages/business-landing"));
const DriverPage = lazy(() => import("@/pages/driver-landing"));
const DriversOrdersPage = lazy(() => import("@/pages/driver-orders"));
const AddOrderPage = lazy(() => import("@/pages/add-order"));

export const USER_LANDING_PAGES: Record<UserRoleEnum, string> = {
  ADMIN: "/",
  BUSINESS: "/business",
  DRIVER: "/rider",
};

const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    errorElement: <PageError />,
    children: [
      {
        path: "/business",
        children: [
          {
            path: "",
            element: (
              <ProtectedRoute roles={["BUSINESS"]}>
                <Suspense fallback={<PageLoader />}>
                  <BusinessPage />
                </Suspense>
              </ProtectedRoute>
            ),
          },
          {
            path: "add-order",
            element: (
              <ProtectedRoute roles={["BUSINESS"]}>
                <Suspense fallback={<PageLoader />}>
                  <AddOrderPage />
                </Suspense>
              </ProtectedRoute>
            ),
          },
        ],
      },
      {
        path: "/rider",
        children: [
          {
            path: "",
            element: (
              <ProtectedRoute roles={["DRIVER"]}>
                <Suspense fallback={<PageLoader />}>
                  <DriverPage />
                </Suspense>
              </ProtectedRoute>
            ),
          },
          {
            path: "my-orders",
            element: (
              <ProtectedRoute roles={["DRIVER"]}>
                <Suspense fallback={<PageLoader />}>
                  <DriversOrdersPage />
                </Suspense>
              </ProtectedRoute>
            ),
          },
        ],
      },
      {
        element: <AdminLayout />,
        errorElement: <PageError />,
        children: [
          {
            path: "/",
            element: (
              <ProtectedRoute roles={["ADMIN"]}>
                <Suspense fallback={<PageLoader />}>
                  <AdminPage />
                </Suspense>
              </ProtectedRoute>
            ),
          },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    errorElement: <PageError />,
    children: [
      {
        path: "/login",
        element: (
          <Suspense fallback={<PageLoader />}>
            <LoginPage />
          </Suspense>
        ),
        errorElement: <PageError />,
      },
      {
        path: "/register",
        element: (
          <Suspense fallback={<PageLoader />}>
            <RegisterPage />
          </Suspense>
        ),
        errorElement: <PageError />,
      },
    ],
  },
  {
    path: "*",
    element: (
      <Suspense fallback={<PageLoader />}>
        <h1>Not Found</h1>
      </Suspense>
    ),
  },
];

export const router = createBrowserRouter(routes);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
