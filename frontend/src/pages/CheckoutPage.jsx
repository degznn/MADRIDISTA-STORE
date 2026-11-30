import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import ErrorMessage from "../components/ErrorMessage";
import { useCart } from "../hooks/useCart";
import api from "../services/api";

export default function CheckoutPage() {
  const { items, clearCart, totalAmount } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const checkout = async () => {
    setLoading(true); setError("");
    try {
      const { data } = await api.post("orders/checkout/", { items: items.map((item) => ({ product_id: item.id, quantity: item.quantity, size: item.selectedSize })) });
      clearCart(); setSuccess(data);
    } catch (requestError) {
      const detail = requestError.response?.data?.items;
      setError(Array.isArray(detail) ? detail.join(" ") : detail ?? "No fue posible procesar el pedido.");
    } finally { setLoading(false); }
  };

  if (!items.length && !success) return <section className="text-center"><p>No hay productos por confirmar.</p><Link className="mt-4 inline-block underline" to="/catalogo">Volver al catálogo</Link></section>;
  if (success) return <section className="border border-emerald-200 bg-emerald-50 p-8 text-emerald-950"><h1 className="font-serif text-3xl font-bold text-emerald-950">Pedido confirmado</h1><p className="mt-3 text-emerald-900">Se creó el pedido #{success.id} por S/ {Number(success.total).toFixed(2)}.</p><button className="mt-5 bg-neutral-950 px-5 py-3 text-sm font-semibold text-white" onClick={() => navigate("/pedidos")}>Ver mis pedidos</button></section>;
  return <section className="mx-auto max-w-xl border border-neutral-200 bg-white p-7 text-neutral-950"><h1 className="font-serif text-3xl font-bold text-neutral-950">Confirmar pedido</h1><p className="mt-3 text-neutral-600">El total y el stock serán validados por el servidor.</p>{error && <div className="mt-5"><ErrorMessage message={error} /></div>}<div className="mt-6 space-y-2 text-sm text-neutral-800">{items.map((item) => <div className="flex justify-between" key={item.id}><span>{item.quantity} × {item.name}{item.selectedSize ? ` · Talla ${item.selectedSize}` : ""}</span><span className="font-medium">S/ {(Number(item.price) * item.quantity).toFixed(2)}</span></div>)}</div><div className="mt-5 border-t border-neutral-200 pt-4 text-lg font-bold text-neutral-950">Total: S/ {totalAmount.toFixed(2)}</div><button className="mt-6 w-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white disabled:bg-neutral-300" disabled={loading} onClick={checkout} type="button">{loading ? "Procesando..." : "Confirmar pedido"}</button></section>;
}
