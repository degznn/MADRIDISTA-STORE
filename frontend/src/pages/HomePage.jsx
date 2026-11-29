import { ArrowRight, PackageCheck, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import Loader from "../components/Loader";
import InfiniteMarquee from "../components/InfiniteMarquee";
import ProductCarousel from "../components/ProductCarousel";
import api from "../services/api";

const HERO_IMAGE = "/images/home-page.webp";

const storeHighlights = [
  { title: "Novedades del catálogo", description: "Explora prendas y accesorios disponibles.", icon: Sparkles, to: "/catalogo" },
  { title: "Carrito listo", description: "Revisa tus productos antes de comprar.", icon: ShoppingBag, to: "/carrito" },
  { title: "Checkout protegido", description: "El total y el stock se validan en el servidor.", icon: ShieldCheck, to: "/checkout" },
  { title: "Pedidos registrados", description: "Consulta tus compras cuando inicies sesión.", icon: PackageCheck, to: "/pedidos" },
];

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
      <section className="grid overflow-hidden border border-[var(--color-line)] bg-[#111313] lg:grid-cols-[.95fr_1.05fr]">
        <div className="order-2 flex min-h-[26rem] flex-col justify-center px-7 py-12 sm:px-12 lg:order-1 lg:min-h-[34rem]">
          <p className="eyebrow">Equipamiento deportivo seleccionado</p>
          <h1 className="display-face motion-reveal mt-5 max-w-[8ch] text-5xl font-black leading-[.88] text-white sm:text-7xl">Vive el juego.</h1>
          <p className="motion-reveal-delay mt-6 max-w-sm text-sm leading-6 text-[var(--color-muted)] sm:text-base">Indumentaria y accesorios para acompañar tu pasión dentro y fuera de la cancha.</p>
          <Link className="primary-action motion-reveal-delay mt-8 flex w-fit items-center gap-2 px-5 py-3 text-sm font-bold" to="/catalogo">Explorar tienda <ArrowRight size={17} /></Link>
          <div className="mt-12 flex gap-6 text-xs text-[var(--color-muted)]"><span className="border-b border-[var(--color-blue)] pb-2 text-[var(--color-blue)]">01 Selección</span><span>02 Novedades</span><span>03 Ofertas</span></div>
        </div>
        <div className="hero-image order-1 min-h-[20rem] bg-cover bg-center sm:min-h-[30rem] lg:order-2 lg:min-h-[34rem]" style={{ backgroundImage: `linear-gradient(90deg, rgba(13,15,16,.08), rgba(13,15,16,.38)), url(${HERO_IMAGE})` }} role="img" aria-label="Balón y calzado deportivo en un campo" />
      </section>

      <InfiniteMarquee duration={36} items={storeHighlights} />

      {loading && <Loader label="Preparando la selección de productos..." />}
      {!loading && <>
        <ProductCarousel description="Una selección para empezar tu colección." products={collections.featured} title="Destacados" />
        <ProductCarousel description="Los últimos productos incorporados al catálogo." products={collections.newItems} title="Novedades" />
        <section className="dark-panel mt-14 p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">Precios especiales</p><h2 className="display-face mt-3 text-3xl font-black text-white">Ofertas para tu próxima compra</h2></div><Link className="border border-[var(--color-blue)] px-4 py-2 text-sm font-bold text-[var(--color-blue)] hover:bg-[var(--color-blue)] hover:text-black" to="/catalogo">Ver catálogo</Link></div>
        </section>
        <ProductCarousel description="Encuentra opciones para cada momento deportivo." products={collections.offers} title="Ofertas" />
      </>}
    </>
  );
}
