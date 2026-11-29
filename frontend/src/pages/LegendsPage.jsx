const legends = [
  ["Alfredo Di Stéfano", "El motor de una generación que transformó el fútbol europeo."],
  ["Raúl González", "Constancia, liderazgo y una trayectoria marcada por el gol."],
  ["Iker Casillas", "Una referencia bajo los tres palos en los partidos decisivos."],
  ["Zinedine Zidane", "Elegancia y visión para cambiar el ritmo de cualquier encuentro."],
  ["Roberto Carlos", "Potencia y precisión desde el lateral, con una personalidad inconfundible."],
  ["Cristiano Ronaldo", "Ambición competitiva y una etapa marcada por registros goleadores."],
];

export default function LegendsPage() {
  return <section><div className="max-w-2xl"><p className="text-sm font-semibold text-[var(--color-blue)]">Ídolos del deporte</p><h1 className="display-face mt-2 text-4xl font-bold text-[var(--color-navy)]">Leyendas del Madrid</h1><p className="mt-4 text-[var(--color-muted)]">Historias breves de figuras que dejaron una huella en la cultura futbolística.</p></div><div className="mt-8 grid gap-5 sm:grid-cols-2">{legends.map(([name, text], index) => <article className="surface-card overflow-hidden" key={name}><div className="flex aspect-[16/8] items-end bg-[linear-gradient(135deg,#0b2a5b,#4673bf)] p-5"><span className="display-face text-6xl font-bold text-white/80">0{index + 1}</span></div><div className="p-5"><h2 className="display-face text-2xl font-bold text-[var(--color-ink)]">{name}</h2><p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">{text}</p></div></article>)}</div></section>;
}
