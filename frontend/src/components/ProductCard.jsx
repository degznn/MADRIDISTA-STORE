import { Shirt, ShoppingBag } from "lucide-react";

import { useCart } from "../hooks/useCart";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const imageUrl = product.image
    ? product.image.startsWith("http")
      ? product.image
      : `http://127.0.0.1:8000${product.image}`
    : null;

  return (
    <article className="product-card overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] bg-white shadow-[var(--shadow-card)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-[linear-gradient(135deg,#e6edf8,#d8e1f1)]">
        {imageUrl ? <img alt={product.name} className="product-image h-full w-full object-cover transition-transform duration-300" src={imageUrl} /> : <div className="flex h-full flex-col items-center justify-center text-[var(--color-blue)]"><Shirt size={52} strokeWidth={1.3} /><span className="mt-3 text-xs font-medium">Imagen disponible pronto</span></div>}
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${product.stock === 0 ? "bg-slate-900 text-white" : product.stock <= 5 ? "bg-[var(--color-coral)] text-white" : "bg-white/95 text-[var(--color-navy)]"}`}>{product.stock === 0 ? "Agotado" : product.stock <= 5 ? "Pocas unidades" : "Disponible"}</span>
      </div>
      <div className="p-4">
      <p className="text-xs font-semibold text-[var(--color-blue)]">{product.category_name}</p>
      <h3 className="display-face mt-1 text-lg font-bold text-[var(--color-ink)]">{product.name}</h3>
      <p className="mt-2 min-h-10 text-sm text-[var(--color-muted)]">{product.description}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-lg font-bold text-[var(--color-ink)]">S/ {Number(product.price).toFixed(2)}</p>
          <p className="text-xs text-[var(--color-muted)]">Stock: {product.stock}</p>
        </div>
        <button
          className="primary-action inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:bg-slate-300"
          disabled={!product.stock}
          onClick={() => addItem(product)}
          type="button"
        >
          <ShoppingBag size={15} /> Agregar
        </button>
      </div>
      </div>
    </article>
  );
}
