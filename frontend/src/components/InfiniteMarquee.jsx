import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function MarqueeCard({ item, duplicate = false }) {
  const Icon = item.icon;

  return (
    <Link className="marquee-card" tabIndex={duplicate ? -1 : undefined} to={item.to}>
      <span className="marquee-card__icon"><Icon aria-hidden="true" size={19} /></span>
      <span className="marquee-card__copy">
        <strong>{item.title}</strong>
        <small>{item.description}</small>
      </span>
      <ArrowUpRight aria-hidden="true" className="marquee-card__arrow" size={17} />
    </Link>
  );
}

export default function InfiniteMarquee({ items, duration = 34 }) {
  if (!items?.length) return null;

  return (
    <section aria-label="Beneficios de Madridista Store" className="infinite-marquee" style={{ "--marquee-duration": `${duration}s` }}>
      <div className="infinite-marquee__track">
        <div className="infinite-marquee__group">
          {items.map((item) => <MarqueeCard item={item} key={item.title} />)}
        </div>
        <div aria-hidden="true" className="infinite-marquee__group">
          {items.map((item) => <MarqueeCard duplicate item={item} key={`duplicate-${item.title}`} />)}
        </div>
      </div>
    </section>
  );
}
