import { Link } from "react-router-dom";

import { useCart } from "../hooks/useCart";

export default function CartPage() {
  const { items, removeItem, totalAmount, updateQuantity } = useCart();
  if (!items.length) return <section className="border border-neutral-200 bg-white p-8 text-center"><h1 className="font-serif text-3xl font-bold">Tu carrito está vacío</h1><Link className="mt-5 inline-block bg-neutral-950 px-5 py-3 text-sm font-semibold text-white" to="/catalogo">Ver catálogo</Link></section>;
  return <section><h1 className="font-serif text-3xl font-bold">Carrito</h1><div className="mt-7 grid gap-8 lg:grid-cols-[1fr_18rem]"><div className="border border-neutral-200 bg-white">{items.map((item) => <div className="flex items-center justify-between gap-4 border-b border-neutral-100 p-4 last:border-0" key={item.id}><div><p className="font-semibold">{item.name}</p><p className="text-sm text-neutral-500">S/ {Number(item.price).toFixed(2)}</p></div><div className="flex items-center gap-3"><input aria-label={`Cantidad de ${item.name}`} className="w-16 border border-neutral-300 p-2" max={item.stock} min="1" onChange={(event) => updateQuantity(item.id, event.target.value)} type="number" value={item.quantity} /><button className="text-sm text-red-700 underline" onClick={() => removeItem(item.id)} type="button">Quitar</button></div></div>)}</div><aside className="h-fit border border-neutral-200 bg-white p-5"><p className="text-sm text-neutral-500">Total</p><p className="mt-1 text-2xl font-bold">S/ {totalAmount.toFixed(2)}</p><Link className="mt-5 block bg-neutral-950 px-4 py-3 text-center text-sm font-semibold text-white" to="/checkout">Continuar al checkout</Link></aside></div></section>;
}
