import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const authed = localStorage.getItem("biriq_auth") === "1";
  if (!authed) return <Navigate to="/login" replace />;
  return children;
}
