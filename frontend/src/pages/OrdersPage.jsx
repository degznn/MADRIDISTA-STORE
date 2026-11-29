import { useEffect, useState } from "react";

import ErrorMessage from "../components/ErrorMessage";
import Loader from "../components/Loader";
import api from "../services/api";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    setLoading(true); setError("");
    try { const { data } = await api.get("orders/"); setOrders(data); }
    catch { setError("No fue posible cargar los pedidos."); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadOrders(); }, []);

  return <section><p className="text-sm font-medium text-amber-700">CUENTA</p><h1 className="mt-2 font-serif text-3xl font-bold">Mis pedidos</h1>{loading && <Loader label="Cargando pedidos..." />}{error && <div className="mt-6"><ErrorMessage message={error} onRetry={loadOrders} /></div>}{!loading && !error && !orders.length && <p className="mt-8 text-neutral-500">Todavía no tienes pedidos.</p>}<div className="mt-7 space-y-4">{orders.map((order) => <article className="border border-neutral-200 bg-white p-5" key={order.id}><div className="flex flex-wrap justify-between gap-3"><div><h2 className="font-semibold">Pedido #{order.id}</h2><p className="mt-1 text-sm text-neutral-500">{new Date(order.created_at).toLocaleString("es-PE")}</p></div><div className="text-right"><p className="font-bold">S/ {Number(order.total).toFixed(2)}</p><p className="text-sm capitalize text-amber-700">{order.status}</p></div></div><ul className="mt-4 border-t border-neutral-100 pt-3 text-sm text-neutral-600">{order.items.map((item) => <li className="flex justify-between py-1" key={item.id}><span>{item.quantity} × {item.product_name}</span><span>S/ {Number(item.unit_price).toFixed(2)}</span></li>)}</ul></article>)}</div></section>;
}
