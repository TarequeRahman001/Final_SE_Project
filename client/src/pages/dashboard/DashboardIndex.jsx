import { Navigate } from "react-router";
import { useAuth } from "../../hooks/useAuth.js";

const START = { admin: "overview", owner: "requests", customer: "bookings" };

export default function DashboardIndex() {
  const { user } = useAuth();
  return <Navigate to={`/dashboard/${START[user.role]}`} replace />;
}
