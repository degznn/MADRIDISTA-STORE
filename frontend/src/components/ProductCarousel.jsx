import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

import ProductCard from "./ProductCard";

export default function ProductCarousel({ products, title, description }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  const slide = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.85, behavior: "smooth" });
  };

  const updateIndicator = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = Math.max(1, track.scrollWidth - track.clientWidth);
    setActive(Math.round((track.scrollLeft / max) * 2));
  };

  if (!products.length) return null;

  return (
    <section className="mt-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[var(--color-blue)]">Selección Madridista</p>
          <h2 className="display-face mt-1 text-3xl font-bold text-[var(--color-ink)]">{title}</h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{description}</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button aria-label={`Ver productos anteriores en ${title}`} className="rounded-full border border-[var(--color-line)] bg-white p-2 text-[var(--color-navy)] hover:border-[var(--color-blue)]" onClick={() => slide(-1)} type="button"><ChevronLeft size={19} /></button>
          <button aria-label={`Ver productos siguientes en ${title}`} className="rounded-full border border-[var(--color-line)] bg-white p-2 text-[var(--color-navy)] hover:border-[var(--color-blue)]" onClick={() => slide(1)} type="button"><ChevronRight size={19} /></button>
        </div>
      </div>
      <div className="carousel-track -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8" onScroll={updateIndicator} ref={trackRef}>
        {products.map((product) => <div className="w-[82vw] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]" key={product.id}><ProductCard product={product} /></div>)}
      </div>
      <div className="mt-2 flex justify-center gap-2" role="status" aria-label={`Posición del carrusel ${title}`}>
        {[0, 1, 2].map((index) => <span className={`h-1.5 rounded-full ${active === index ? "w-5 bg-[var(--color-blue)]" : "w-1.5 bg-slate-300"}`} key={index} />)}
      </div>
    </section>
  );
}
