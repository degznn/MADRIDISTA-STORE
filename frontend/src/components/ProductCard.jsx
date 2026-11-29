import { ShoppingBag } from "lucide-react";

import { useCart } from "../hooks/useCart";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const imageUrl = product.image
    ? product.image.startsWith("http")
      ? product.image
      : `http://127.0.0.1:8000${product.image}`
    : null;

  return (
    <article className="group border border-neutral-200 bg-white p-4 transition hover:border-neutral-400">
      <div className="flex aspect-[4/3] items-center justify-center bg-neutral-100 text-xs text-neutral-400">
        {imageUrl ? <img alt={product.name} className="h-full w-full object-cover" src={imageUrl} /> : "Sin imagen"}
      </div>
      <p className="mt-4 text-xs font-medium tracking-wide text-amber-700">{product.category_name}</p>
      <h3 className="mt-1 font-semibold text-neutral-950">{product.name}</h3>
      <p className="mt-2 min-h-10 text-sm text-neutral-600">{product.description}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-lg font-semibold">S/ {Number(product.price).toFixed(2)}</p>
          <p className="text-xs text-neutral-500">Stock: {product.stock}</p>
        </div>
        <button
          className="inline-flex items-center gap-2 bg-neutral-950 px-3 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:bg-neutral-300"
          disabled={!product.stock}
          onClick={() => addItem(product)}
          type="button"
        >
          <ShoppingBag size={15} /> Agregar
        </button>
      </div>
    </article>
  );
}
