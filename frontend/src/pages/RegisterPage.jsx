import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import AuthForm from "../components/AuthForm";
import { useAuth } from "../hooks/useAuth";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (form) => {
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/catalogo", { replace: true });
    } catch (requestError) {
      const details = requestError.response?.data;
      setError(typeof details === "object" ? Object.values(details).flat().join(" ") : "No fue posible crear la cuenta.");
    } finally {
      setLoading(false);
    }
  };

  return <><AuthForm error={error} loading={loading} mode="register" onSubmit={submit} /><p className="mt-4 text-center text-sm text-neutral-600">¿Ya tienes cuenta? <Link className="underline" to="/login">Ingresa</Link></p></>;
}
