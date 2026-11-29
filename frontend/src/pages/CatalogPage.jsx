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
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-amber-700">CATÁLOGO</p>
          <h1 className="mt-2 font-serif text-3xl font-bold">Productos disponibles</h1>
        </div>
        <label className="text-sm text-neutral-600">
          Categoría
          <select className="ml-2 border border-neutral-300 bg-white px-3 py-2 text-neutral-950" onChange={(event) => setCategory(event.target.value)} value={category}>
            <option value="">Todas</option>
            {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
      </div>
      {loading && <Loader label="Cargando productos..." />}
      {error && <ErrorMessage message={error} onRetry={loadCatalog} />}
      {!loading && !error && visibleProducts.length === 0 && <p className="py-10 text-center text-neutral-500">No hay productos en esta categoría.</p>}
      {!loading && !error && visibleProducts.length > 0 && <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
    </section>
  );
}
