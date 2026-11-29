import { Navigate, useLocation } from "react-router-dom";

import Loader from "./Loader";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute({ children, staffOnly = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loader label="Verificando sesión..." />;
  if (!user) return <Navigate replace state={{ from: location }} to="/login" />;
  if (staffOnly && !user.is_staff) return <Navigate replace to="/" />;
  return children;
}
