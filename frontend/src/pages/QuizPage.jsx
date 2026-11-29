import { useState } from "react";

const questions = [
  { question: "¿Cuántos jugadores tiene un equipo en el campo al iniciar un partido?", options: ["9", "10", "11", "12"], answer: 2 },
  { question: "¿Qué valor deportivo guía mejor a un equipo?", options: ["Individualismo", "Disciplina", "Improvisación", "Suerte"], answer: 1 },
  { question: "¿Qué posición protege directamente la portería?", options: ["Delantero", "Mediocampista", "Portero", "Extremo"], answer: 2 },
  { question: "¿Qué acción reinicia el juego después de que el balón sale por una banda?", options: ["Saque de banda", "Penal", "Córner", "Saque de meta"], answer: 0 },
  { question: "¿Qué cualidad mejora la coordinación de un equipo?", options: ["Comunicación", "Individualismo", "Prisa", "Azar"], answer: 0 },
];

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const current = questions[step];

  const answer = (index) => {
    const nextScore = score + Number(index === current.answer);
    if (step === questions.length - 1) { setScore(nextScore); setFinished(true); return; }
    setScore(nextScore); setStep(step + 1);
  };
  const reset = () => { setStep(0); setScore(0); setFinished(false); };

  return <section className="mx-auto max-w-2xl"><div className="surface-card overflow-hidden"><div className="bg-[var(--color-navy)] p-7 text-white sm:p-9"><p className="text-sm font-semibold text-blue-200">Reto deportivo</p><h1 className="display-face mt-2 text-4xl font-bold">Madridista Quiz</h1><p className="mt-3 text-sm text-blue-100">Cinco preguntas sobre fútbol, valores deportivos e historia.</p></div><div className="p-7 sm:p-9">{finished ? <div className="text-center"><p className="text-sm font-semibold text-[var(--color-blue)]">Resultado final</p><p className="display-face mt-2 text-6xl font-bold text-[var(--color-navy)]">{score}/{questions.length}</p><p className="mt-4 text-[var(--color-muted)]">{score === questions.length ? "Excelente, dominaste el reto." : score >= 3 ? "Muy bien. Conoces el espíritu del juego." : "Buen intento. Puedes repetirlo cuando quieras."}</p><button className="primary-action mt-7 px-5 py-3 text-sm font-semibold" onClick={reset} type="button">Jugar otra vez</button></div> : <><div className="h-1.5 overflow-hidden rounded-full bg-blue-100"><div className="h-full bg-[var(--color-coral)] transition-all" style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div><p className="mt-5 text-sm font-semibold text-[var(--color-blue)]">Pregunta {step + 1} de {questions.length}</p><h2 className="display-face mt-3 text-2xl font-bold text-[var(--color-ink)]">{current.question}</h2><div className="mt-7 grid gap-3">{current.options.map((option, index) => <button className="rounded-[var(--radius-control)] border border-[var(--color-line)] px-4 py-3 text-left text-sm font-semibold hover:border-[var(--color-blue)] hover:bg-blue-50" key={option} onClick={() => answer(index)} type="button">{option}</button>)}</div></>}</div></div></section>;
}
