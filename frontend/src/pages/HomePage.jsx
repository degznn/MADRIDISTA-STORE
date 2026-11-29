import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="grid min-h-[60vh] place-items-center border border-neutral-200 bg-white px-6 text-center">
      <div className="max-w-2xl">
        <p className="text-sm font-medium tracking-wide text-amber-700">COLECCIÓN DEPORTIVA</p>
        <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight text-neutral-950 sm:text-6xl">
          Equipamiento para vivir el deporte.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-neutral-600">
          Explora productos seleccionados desde el catálogo conectado a nuestra API.
        </p>
        <Link className="mt-8 inline-block bg-neutral-950 px-6 py-3 text-sm font-semibold text-white" to="/catalogo">
          Ver catálogo
        </Link>
      </div>
    </section>
  );
}
