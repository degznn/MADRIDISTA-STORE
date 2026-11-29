import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

import AuthForm from "../components/AuthForm";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async ({ username, password }) => {
    setError("");
    setLoading(true);
    try {
      await login({ username, password });
      navigate(location.state?.from?.pathname ?? "/catalogo", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.detail ?? "No fue posible iniciar sesión.");
    } finally {
      setLoading(false);
    }
  };

  return <><AuthForm error={error} loading={loading} mode="login" onSubmit={submit} /><p className="mt-4 text-center text-sm text-neutral-600">¿No tienes cuenta? <Link className="underline" to="/registro">Regístrate</Link></p></>;
}
