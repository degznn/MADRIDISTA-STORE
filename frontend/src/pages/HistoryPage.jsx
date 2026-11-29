import { useState } from "react";

const moments = [
  ["1902", "Fundación", "Nace una institución deportiva que marcaría generaciones."],
  ["1950–1960", "Proyección internacional", "Una época de expansión y reconocimiento fuera de España."],
  ["2000", "Nueva era", "El club consolida una identidad global y competitiva."],
  ["2014", "La Décima", "Una final recordada por la perseverancia hasta el último minuto."],
  ["2022", "Identidad competitiva", "Una nueva generación confirma el valor de la resiliencia en Europa."],
  ["Hoy", "Legado vivo", "La historia continúa con una comunidad deportiva mundial."],
];

export default function HistoryPage() {
  const [selectedMoment, setSelectedMoment] = useState(0);
  return <section className="mx-auto max-w-3xl"><p className="eyebrow">Desde 1902</p><h1 className="display-face mt-2 text-4xl font-black text-white">Historia del club</h1><p className="mt-4 max-w-2xl text-[var(--color-muted)]">Selecciona un hito para recorrer los momentos que construyeron una identidad deportiva.</p><ol className="mt-10 space-y-4 border-l border-[var(--color-line)] pl-7">{moments.map(([year, title, text], index) => { const selected = selectedMoment === index; return <li className="relative" key={year}><span className={`absolute -left-[34px] top-5 h-3 w-3 border-2 border-[var(--color-paper)] ${selected ? "bg-[var(--color-blue)]" : "bg-[#4a514e]"}`} /><button aria-pressed={selected} className={`interactive-card mt-1 w-full border p-5 text-left ${selected ? "border-[var(--color-blue)] bg-[#1a1f1d]" : "border-[var(--color-line)] bg-[#141717]"}`} onClick={() => setSelectedMoment(index)} type="button"><p className="product-meta text-[var(--color-blue)]">{year}</p><h2 className="display-face mt-2 text-2xl font-bold text-white">{title}</h2>{selected && <p className="motion-reveal mt-3 text-sm leading-6 text-[var(--color-muted)]">{text}</p>}<span className="mt-4 inline-block text-xs font-bold text-[var(--color-blue)]">{selected ? "Hito seleccionado" : "Explorar este momento"}</span></button></li>; })}</ol></section>;
}
