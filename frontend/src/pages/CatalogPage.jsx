import { useEffect, useMemo, useState } from "react";

import ErrorMessage from "../components/ErrorMessage";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import api from "../services/api";

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCatalog = async () => {
    setLoading(true);
    setError("");
    try {
      const [productsResponse, categoriesResponse] = await Promise.all([
        api.get("products/"),
        api.get("categories/"),
      ]);
      setProducts(productsResponse.data);
      setCategories(categoriesResponse.data);
    } catch {
      setError("No fue posible cargar el catálogo. Verifica que el backend esté activo.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCatalog(); }, []);

  const visibleProducts = useMemo(
    () => products.filter((product) => !category || String(product.category) === category),
    [products, category],
  );

  return (
    <section>
      <div className="surface-card mb-8 flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-end sm:p-8">
        <div>
          <div className="gold-rule" />
          <p className="mt-4 text-sm font-medium text-[var(--color-blue)]">Catálogo</p>
          <h1 className="display-face mt-2 text-4xl font-bold text-[var(--color-ink)]">Productos disponibles</h1>
        </div>
        <label className="text-sm text-neutral-600">
          Categoría
          <select className="control-field ml-2" onChange={(event) => setCategory(event.target.value)} value={category}>
            <option value="">Todas</option>
            {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
      </div>
      {loading && <Loader label="Cargando productos..." />}
      {error && <ErrorMessage message={error} onRetry={loadCatalog} />}
      {!loading && !error && visibleProducts.length === 0 && <div className="surface-card py-12 text-center"><p className="text-[var(--color-muted)]">No hay productos en esta categoría.</p><button className="primary-action mt-4 px-4 py-2 text-sm font-semibold" onClick={() => setCategory("")} type="button">Ver todos los productos</button></div>}
      {!loading && !error && visibleProducts.length > 0 && <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
    </section>
  );
}
