import { useState } from "react";
import { Shirt, ShoppingBag } from "lucide-react";

import { useCart } from "../hooks/useCart";

const apiOrigin = new URL(
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api/",
).origin;

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const sizes = product.available_sizes ?? [];
  const [selectedSize, setSelectedSize] = useState(sizes[0] ?? null);
  const imageUrl = (() => {
    if (!product.image) return null;
    if (!product.image.startsWith("http")) return `${apiOrigin}${product.image}`;

    const parsedImage = new URL(product.image);
    return parsedImage.protocol === "http:" || ["127.0.0.1", "localhost"].includes(parsedImage.hostname)
      ? `${apiOrigin}${parsedImage.pathname}${parsedImage.search}`
      : product.image;
  })();

  return (
    <article className="product-card overflow-hidden border border-[var(--color-line)] bg-[#121515] shadow-[var(--shadow-card)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#1c2020]">
        {imageUrl ? <img alt={product.name} className="product-image h-full w-full object-cover transition-transform duration-300" src={imageUrl} /> : <div className="flex h-full flex-col items-center justify-center text-[var(--color-blue)]"><Shirt size={52} strokeWidth={1.3} /><span className="mt-3 text-xs font-medium">Imagen disponible pronto</span></div>}
        <span className={`product-meta absolute left-3 top-3 border px-2 py-1 ${product.stock === 0 ? "border-white/20 bg-black/70 text-white" : product.stock <= 5 ? "border-[var(--color-coral)] bg-[#151515] text-[var(--color-coral)]" : "border-white/25 bg-black/55 text-white"}`}>{product.stock === 0 ? "Agotado" : product.stock <= 5 ? "Pocas unidades" : "Disponible"}</span>
      </div>
      <div className="p-4">
      <p className="product-meta text-[var(--color-muted)]">{product.category_name}</p>
      <h3 className="display-face mt-2 text-lg font-bold text-white">{product.name}</h3>
      <p className="mt-2 min-h-10 text-sm text-[var(--color-muted)]">{product.description}</p>
      {sizes.length > 0 && <div className="mt-3"><p className="text-xs font-semibold text-white">Selecciona tu talla</p><div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={`Tallas disponibles para ${product.name}`}>{sizes.map((size) => <button aria-pressed={selectedSize === size} className={`border px-2 py-1 text-xs font-semibold transition ${selectedSize === size ? "border-[var(--color-blue)] bg-[var(--color-blue)] text-black" : "border-[var(--color-line)] bg-[#1a1e1d] text-[var(--color-blue)] hover:border-[var(--color-blue)]"}`} key={size} onClick={() => setSelectedSize(size)} type="button">{size}</button>)}</div></div>}
      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-lg font-bold text-[var(--color-blue)]">S/ {Number(product.price).toFixed(2)}</p>
          <p className="text-xs text-[var(--color-muted)]">Stock: {product.stock}</p>
        </div>
        <button
          className="primary-action inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:bg-slate-300"
          disabled={!product.stock}
          onClick={() => addItem(product, selectedSize)}
          type="button"
        >
          <ShoppingBag size={15} /> Agregar
        </button>
      </div>
      </div>
    </article>
  );
}
