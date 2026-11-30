import { useState } from "react";

const legends = [
  { name: "Santiago Bernabéu", era: "1943–1978", text: "Presidió una transformación institucional y deportiva que dio forma al club moderno.", image: "/images/leyendas/Santiago_Bernabeu.jpg" },
  { name: "Alfredo Di Stéfano", era: "Década de 1950", text: "El motor de una generación que transformó el fútbol europeo.", image: "/images/leyendas/Di_Stefano.jpg" },
  { name: "Ferenc Puskás", era: "Década de 1960", text: "Talento, precisión y una sociedad histórica en el ataque blanco.", image: "/images/leyendas/Puskas_ferec.jpg" },
  { name: "Paco Gento", era: "1953–1971", text: "Referencia de velocidad y amplitud, ligado a una época irrepetible.", image: "/images/leyendas/paco-gento.jpg" },
  { name: "Raúl González", era: "Década de 1990", text: "Constancia, liderazgo y una trayectoria marcada por el gol.", image: "/images/leyendas/Raul_Gonzalez.jpg" },
  { name: "Iker Casillas", era: "Década de 2000", text: "Una referencia bajo los tres palos en los partidos decisivos.", image: "/images/leyendas/iker-casilla.jpg" },
  { name: "Roberto Carlos", era: "Década de 2000", text: "Potencia y precisión desde el lateral, con una personalidad inconfundible.", image: "/images/leyendas/roberto-carlos.jpg" },
  { name: "Zinedine Zidane", era: "Década de 2000", text: "Elegancia y visión para cambiar el ritmo de cualquier encuentro.", image: "/images/leyendas/zinedine-zidane.jpg" },
  { name: "Sergio Ramos", era: "Década de 2010", text: "Carácter competitivo y aportes decisivos desde la defensa.", image: "/images/leyendas/ramos.jpg" },
  { name: "Cristiano Ronaldo", era: "Década de 2010", text: "Ambición competitiva y una etapa marcada por registros goleadores.", image: "/images/leyendas/cristiano-ronaldo.jpg" },
  { name: "Luka Modrić", era: "Década de 2010", text: "Control del ritmo, técnica y continuidad en la élite internacional.", image: "/images/leyendas/Luka_Modric.jpg" },
  { name: "Karim Benzema", era: "Década de 2020", text: "Movilidad, asociación y liderazgo ofensivo en grandes noches.", image: "/images/leyendas/karim-benzema.jpg" },
];

export default function LegendsPage() {
  const [activeLegend, setActiveLegend] = useState(null);
  return <section><div className="max-w-2xl"><p className="eyebrow">Ídolos del deporte</p><h1 className="display-face mt-2 text-4xl font-black text-white">Leyendas del Madrid</h1><p className="mt-4 text-[var(--color-muted)]">Doce figuras para recorrer distintas épocas de una historia deportiva.</p></div><div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{legends.map((legend, index) => { const expanded = activeLegend === index; return <article className={`interactive-card overflow-hidden border ${expanded ? "border-[var(--color-blue)] bg-[#1a1f1d]" : "border-[var(--color-line)] bg-[#141717]"}`} key={legend.name}><button aria-expanded={expanded} aria-label={`Ver información de ${legend.name}`} className="block w-full text-left" onClick={() => setActiveLegend(expanded ? null : index)} type="button"><div className="relative flex aspect-[4/3] items-end overflow-hidden bg-[linear-gradient(135deg,#183d78,#4673bf)] p-5" style={{ backgroundImage: `linear-gradient(0deg, rgba(0,0,0,.72), rgba(0,0,0,.08)), url(${legend.image})`, backgroundPosition: "center", backgroundSize: "cover" }}><span className="display-face text-5xl font-black text-white/85">{String(index + 1).padStart(2, "0")}</span><span className="product-meta absolute right-5 top-5 border border-white/30 bg-black/30 px-2 py-1 text-white">{legend.era}</span></div><div className="p-5"><h2 className="display-face text-2xl font-bold text-white">{legend.name}</h2><p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">{legend.text}</p>{expanded && <p className="motion-reveal mt-4 border-t border-[var(--color-line)] pt-4 text-sm leading-6 text-white/80">Agrega una imagen en <code className="text-[var(--color-blue)]">public/images/leyendas</code> usando el nombre indicado para completar esta ficha.</p>}<span className="mt-5 inline-block text-sm font-bold text-[var(--color-blue)]">{expanded ? "Ocultar ficha" : "Ver ficha"}</span></div></button></article>; })}</div></section>;
}
