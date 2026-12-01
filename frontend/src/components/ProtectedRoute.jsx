import { Navigate, useLocation } from "react-router-dom";

import Loader from "./Loader";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute({ children, staffOnly = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loader label="Verificando sesión..." />;
  if (!user) return <Navigate replace state={{ from: location }} to="/login" />;
  const isStaff = user.is_staff === true || user.is_staff === 1 || user.is_staff === "true";
  if (staffOnly && !isStaff) return <Navigate replace to="/" />;
  return children;
}
