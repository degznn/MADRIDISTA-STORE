import { useState } from "react";

const questions = [
  { question: "¿En qué año se fundó el Madrid Football Club?", options: ["1898", "1902", "1910", "1920"], answer: 1 },
  { question: "¿Qué título recibió el club en 1920?", options: ["Real", "Imperial", "Nacional", "Europeo"], answer: 0 },
  { question: "¿Cómo se llama el estadio del Real Madrid?", options: ["Santiago Bernabéu", "Alfredo Di Stéfano", "Chamartín Norte", "La Castellana"], answer: 0 },
  { question: "¿Qué competición europea ha ganado más veces el Real Madrid?", options: ["Europa League", "Champions League", "Recopa", "Conference League"], answer: 1 },
  { question: "¿Qué apodo identifica tradicionalmente al Real Madrid?", options: ["Los Blancos", "Los Rojos", "Los Leones", "Los Azules"], answer: 0 },
  { question: "¿Quién fue conocido como la Saeta Rubia?", options: ["Puskás", "Di Stéfano", "Raúl", "Zidane"], answer: 1 },
  { question: "¿Qué jugador destacó por su velocidad en la banda izquierda?", options: ["Paco Gento", "Iker Casillas", "Luka Modrić", "Sergio Ramos"], answer: 0 },
  { question: "¿Qué número suele identificar a un portero?", options: ["7", "9", "10", "1"], answer: 3 },
  { question: "¿Quién fue capitán y portero del Madrid durante una etapa de grandes títulos?", options: ["Iker Casillas", "Roberto Carlos", "Karim Benzema", "Paco Gento"], answer: 0 },
  { question: "¿Qué jugador es reconocido por sus centros y golpeos con la zurda desde la defensa?", options: ["Roberto Carlos", "Raúl", "Bellingham", "Puskás"], answer: 0 },
  { question: "¿Qué entrenador ganó tres Champions League consecutivas con el Madrid?", options: ["Vicente del Bosque", "Zinedine Zidane", "Carlo Ancelotti", "José Mourinho"], answer: 1 },
  { question: "¿Qué jugador francés fue campeón como futbolista y entrenador del Madrid?", options: ["Benzema", "Zidane", "Camavinga", "Makelele"], answer: 1 },
  { question: "¿Qué centrocampista croata es reconocido por controlar el ritmo del juego?", options: ["Modrić", "Ronaldo", "Ramos", "Casillas"], answer: 0 },
  { question: "¿Qué delantero portugués marcó una etapa goleadora histórica en el club?", options: ["Figo", "Cristiano Ronaldo", "Pepe", "Carvalho"], answer: 1 },
  { question: "¿Qué valor representa mejor la historia competitiva del Real Madrid?", options: ["Resiliencia", "Desinterés", "Improvisación", "Individualismo"], answer: 0 },
];

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selected, setSelected] = useState(null);
  const current = questions[step];

  const answer = (index) => {
    if (selected !== null) return;
    setSelected(index);
    const nextScore = score + Number(index === current.answer);
    window.setTimeout(() => {
      if (step === questions.length - 1) { setScore(nextScore); setFinished(true); return; }
      setScore(nextScore); setStep((currentStep) => currentStep + 1); setSelected(null);
    }, 420);
  };
  const reset = () => { setStep(0); setScore(0); setFinished(false); setSelected(null); };

  return <section className="mx-auto max-w-2xl"><div className="surface-card overflow-hidden"><div className="bg-[#111313] p-7 text-white sm:p-9"><p className="eyebrow">Reto madridista</p><h1 className="display-face mt-2 text-4xl font-black">Madridista Quiz</h1><p className="mt-3 text-sm text-[var(--color-muted)]">Quince preguntas sobre la historia, las leyendas y los títulos del Real Madrid.</p></div><div className="p-7 sm:p-9">{finished ? <div className="motion-reveal text-center"><p className="eyebrow">Resultado final</p><p className="display-face mt-2 text-6xl font-black text-[var(--color-blue)]">{score}/{questions.length}</p><p className="mt-4 text-[var(--color-muted)]">{score === questions.length ? "Excelente, conoces toda la historia madridista." : score >= 10 ? "Muy bien. Tienes un gran conocimiento del Madrid." : "Buen intento. Repasa las secciones de Historia y Leyendas y vuelve a jugar."}</p><button className="primary-action mt-7 px-5 py-3 text-sm font-semibold" onClick={reset} type="button">Jugar otra vez</button></div> : <><div className="h-1.5 overflow-hidden bg-[#303634]"><div className="h-full bg-[var(--color-blue)] transition-all duration-500" style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div><p className="mt-5 text-sm font-semibold text-[var(--color-blue)]">Pregunta {step + 1} de {questions.length}</p><div className="motion-reveal" key={step}><h2 className="display-face mt-3 text-2xl font-bold text-white">{current.question}</h2><div className="mt-7 grid gap-3">{current.options.map((option, index) => <button className={`interactive-card border px-4 py-3 text-left text-sm font-semibold ${selected === index ? "border-[var(--color-blue)] bg-[var(--color-blue)] text-black" : "border-[var(--color-line)] text-white hover:bg-[#1d2220]"}`} disabled={selected !== null} key={option} onClick={() => answer(index)} type="button">{option}</button>)}</div></div></>}</div></div></section>;
}
