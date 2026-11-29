import { ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import Loader from "../components/Loader";
import ProductCarousel from "../components/ProductCarousel";
import api from "../services/api";

const HERO_IMAGE = "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1600&q=85";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("products/")
      .then(({ data }) => setProducts(data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const collections = useMemo(() => ({
    featured: products.slice(0, 6),
    newItems: [...products].reverse().slice(0, 6),
    offers: [...products].sort((a, b) => Number(a.price) - Number(b.price)).slice(0, 6),
  }), [products]);

  return (
    <>
      <section className="grid overflow-hidden rounded-[24px] bg-[var(--color-cloud)] lg:grid-cols-[1.18fr_.82fr]">
        <div className="min-h-[22rem] bg-cover bg-center sm:min-h-[31rem]" style={{ backgroundImage: `url(${HERO_IMAGE})` }} role="img" aria-label="Jugadores de fútbol durante un entrenamiento" />
        <div className="flex flex-col justify-center p-7 sm:p-12">
          <p className="text-sm font-semibold text-[var(--color-blue)]">Nueva temporada</p>
          <h1 className="display-face mt-3 text-4xl font-bold leading-tight text-[var(--color-navy)] sm:text-5xl">Tu pasión también juega.</h1>
          <p className="mt-5 max-w-md text-base leading-7 text-[var(--color-muted)]">Una colección deportiva para llevar la energía de la cancha a cada día.</p>
          <Link className="primary-action mt-8 flex w-fit items-center gap-2 px-5 py-3 text-sm font-semibold" to="/catalogo">Ver productos <ArrowRight size={17} /></Link>
        </div>
      </section>

      {loading && <Loader label="Preparando la selección de productos..." />}
      {!loading && <>
        <ProductCarousel description="Una selección para empezar tu colección." products={collections.featured} title="Destacados" />
        <ProductCarousel description="Los últimos productos incorporados al catálogo." products={collections.newItems} title="Novedades" />
        <section className="mt-14 rounded-[var(--radius-card)] bg-[var(--color-navy)] p-7 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-sm font-semibold text-blue-200">Precios especiales</p><h2 className="display-face mt-2 text-3xl font-bold">Ofertas para tu próxima compra</h2></div><Link className="rounded-[var(--radius-control)] border border-white/50 px-4 py-2 text-sm font-semibold hover:bg-white hover:text-[var(--color-navy)]" to="/catalogo">Ver catálogo</Link></div>
        </section>
        <ProductCarousel description="Encuentra opciones para cada momento deportivo." products={collections.offers} title="Ofertas" />
      </>}
    </>
  );
}
