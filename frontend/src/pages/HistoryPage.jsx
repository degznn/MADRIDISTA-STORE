const moments = [
  ["1902", "Fundación", "Nace una institución deportiva que marcaría generaciones."],
  ["1950–1960", "Proyección internacional", "Una época de expansión y reconocimiento fuera de España."],
  ["2000", "Nueva era", "El club consolida una identidad global y competitiva."],
  ["2014", "La Décima", "Una final recordada por la perseverancia hasta el último minuto."],
  ["2022", "Identidad competitiva", "Una nueva generación confirma el valor de la resiliencia en Europa."],
  ["Hoy", "Legado vivo", "La historia continúa con una comunidad deportiva mundial."],
];

export default function HistoryPage() {
  return <section className="mx-auto max-w-3xl"><p className="text-sm font-semibold text-[var(--color-blue)]">Desde 1902</p><h1 className="display-face mt-2 text-4xl font-bold text-[var(--color-navy)]">Historia del club</h1><p className="mt-4 max-w-2xl text-[var(--color-muted)]">Una línea de tiempo pensada para recorrer los momentos que construyeron una identidad deportiva.</p><ol className="mt-10 space-y-6 border-l-2 border-blue-100 pl-7">{moments.map(([year, title, text]) => <li className="relative" key={year}><span className="absolute -left-[35px] top-1 h-4 w-4 rounded-full border-4 border-[var(--color-paper)] bg-[var(--color-coral)]" /><p className="text-sm font-bold text-[var(--color-blue)]">{year}</p><article className="surface-card mt-2 p-5"><h2 className="display-face text-2xl font-bold">{title}</h2><p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{text}</p></article></li>)}</ol></section>;
}
