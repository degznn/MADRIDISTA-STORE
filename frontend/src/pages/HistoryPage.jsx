import { useState } from "react";

const moments = [
  { year: "1902", title: "Fundación", text: "Nace el Madrid Football Club y comienza una historia ligada al deporte de la capital.", image: "/images/historia/1902-fundacion.jpg" },
  { year: "1920", title: "El título de Real", text: "El club recibe el título de Real y adopta una identidad que permanecería en el tiempo.", image: "/images/historia/1920-titulo-real.jpg" },
  { year: "1943", title: "Una nueva presidencia", text: "Santiago Bernabéu inicia una etapa de reorganización institucional y crecimiento deportivo.", image: "/images/historia/1943-bernabeu.jpg" },
  { year: "1947", title: "Nuevo estadio", text: "Se inaugura el estadio que posteriormente llevaría el nombre de Santiago Bernabéu.", image: "/images/historia/1947-estadio.jpg" },
  { year: "1956", title: "Primera Copa de Europa", text: "El equipo conquista el primer título europeo de una serie que marcaría su proyección internacional.", image: "/images/historia/1956-europa.jpg" },
  { year: "1966", title: "La generación Ye-Yé", text: "Una plantilla de fuerte presencia nacional alcanza una nueva Copa de Europa.", image: "/images/historia/1966-yeye.jpg" },
  { year: "1998", title: "La Séptima", text: "El club vuelve a conquistar la máxima competición continental después de una larga espera.", image: "/images/historia/1998-septima.jpg" },
  { year: "2002", title: "Centenario y Novena", text: "La celebración del centenario coincide con otra conquista continental de gran impacto.", image: "/images/historia/2002-novena.jpg" },
  { year: "2014", title: "La Décima", text: "Una final recordada por la perseverancia hasta el último minuto y por su valor simbólico.", image: "/images/historia/2014-decima.jpg" },
  { year: "2016", title: "La Undécima", text: "El equipo suma una nueva Copa de Europa en una etapa de consolidación competitiva.", image: "/images/historia/2016-undecima.jpg" },
  { year: "2018", title: "La Decimotercera", text: "Tres títulos continentales consecutivos confirman una de las rachas más destacadas del fútbol europeo.", image: "/images/historia/2018-decimotercera.jpg" },
  { year: "2022", title: "La Decimocuarta", text: "Una nueva campaña europea demuestra la capacidad del equipo para competir en escenarios adversos.", image: "/images/historia/2022-decimocuarta.jpg" },
  { year: "2024", title: "La Decimoquinta", text: "El palmarés continental alcanza una nueva cifra histórica tras otra temporada sobresaliente.", image: "/images/historia/2024-decimoquinta.jpg" },
  { year: "Hoy", title: "Legado vivo", text: "La historia continúa con una comunidad deportiva global y nuevas generaciones de aficionados.", image: "/images/historia/hoy-legado.jpg" },
];

export default function HistoryPage() {
  const [selectedMoment, setSelectedMoment] = useState(0);
  return <section className="mx-auto max-w-3xl"><p className="eyebrow">Desde 1902</p><h1 className="display-face mt-2 text-4xl font-black text-white">Historia del club</h1><p className="mt-4 max-w-2xl text-[var(--color-muted)]">Catorce momentos para recorrer una identidad construida a través de distintas épocas.</p><ol className="mt-10 space-y-4 border-l border-[var(--color-line)] pl-7">{moments.map((moment, index) => { const selected = selectedMoment === index; return <li className="relative" key={moment.year}><span className={`absolute -left-[34px] top-5 h-3 w-3 border-2 border-[var(--color-paper)] ${selected ? "bg-[var(--color-blue)]" : "bg-[#4a514e]"}`} /><button aria-pressed={selected} className={`interactive-card mt-1 w-full border p-5 text-left ${selected ? "border-[var(--color-blue)] bg-[#1a1f1d]" : "border-[var(--color-line)] bg-[#141717]"}`} onClick={() => setSelectedMoment(index)} type="button"><p className="product-meta text-[var(--color-blue)]">{moment.year}</p><h2 className="display-face mt-2 text-2xl font-bold text-white">{moment.title}</h2>{selected && <div className="motion-reveal mt-4 grid gap-4 border-t border-[var(--color-line)] pt-4 sm:grid-cols-[9rem_1fr]"><div className="aspect-[4/3] bg-[linear-gradient(135deg,#183d78,#1d6b50)]" style={{ backgroundImage: `linear-gradient(135deg,rgba(12,15,14,.25),rgba(12,15,14,.6)),url(${moment.image})`, backgroundPosition: "center", backgroundSize: "cover" }} /><div><p className="text-sm leading-6 text-[var(--color-muted)]">{moment.text}</p></div></div>}<span className="mt-4 inline-block text-xs font-bold text-[var(--color-blue)]">{selected ? "Hito seleccionado" : "Explorar este momento"}</span></button></li>; })}</ol></section>;
}
