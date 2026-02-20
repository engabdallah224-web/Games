import { Navigate } from "react-router-dom";

export default function AdminGuard({ children }) {
  const auth = localStorage.getItem("biriq_auth") === "1";
  const role = localStorage.getItem("biriq_role");

  if (!auth) return <Navigate to="/login" replace />;
  if (role !== "admin") return <Navigate to="/dashboard" replace />;

  return children;
}