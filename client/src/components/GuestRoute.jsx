import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { Spinner } from "./ui.jsx";

/** Login and registration are only for guests. After signing in, returns to the page they came from. */
export default function GuestRoute() {
  const { status } = useAuth();
  const { state } = useLocation();

  if (status === "loading") return <Spinner />;
  if (status === "authenticated") return <Navigate to={state?.from ?? "/dashboard"} replace />;
  return <Outlet />;
}
