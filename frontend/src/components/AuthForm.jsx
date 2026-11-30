import { useState } from "react";

export default function AuthForm({ mode, onSubmit, loading, error }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    first_name: "",
    last_name: "",
  });

  const changeField = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="mx-auto max-w-md border border-neutral-200 bg-white p-7 text-neutral-950" onSubmit={submit}>
      <h1 className="font-serif text-3xl font-bold text-neutral-950">{isRegister ? "Crear cuenta" : "Ingresar"}</h1>
      <p className="mt-2 text-sm text-neutral-600">{isRegister ? "Regístrate para realizar pedidos." : "Accede para continuar con tu compra."}</p>
      {error && <p className="mt-5 border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <div className="mt-6 grid gap-4">
        {isRegister && <><label className="text-sm font-semibold text-neutral-800">Nombres<input className="mt-1 w-full border border-neutral-300 bg-white p-2 text-neutral-950" name="first_name" onChange={changeField} value={form.first_name} /></label><label className="text-sm font-semibold text-neutral-800">Apellidos<input className="mt-1 w-full border border-neutral-300 bg-white p-2 text-neutral-950" name="last_name" onChange={changeField} value={form.last_name} /></label></>}
        <label className="text-sm font-semibold text-neutral-800">Usuario<input required autoComplete="username" className="mt-1 w-full border border-neutral-300 bg-white p-2 text-neutral-950" name="username" onChange={changeField} value={form.username} /></label>
        {isRegister && <label className="text-sm font-semibold text-neutral-800">Correo<input required type="email" className="mt-1 w-full border border-neutral-300 bg-white p-2 text-neutral-950" name="email" onChange={changeField} value={form.email} /></label>}
        <label className="text-sm font-semibold text-neutral-800">Contraseña<input required minLength="8" autoComplete={isRegister ? "new-password" : "current-password"} type="password" className="mt-1 w-full border border-neutral-300 bg-white p-2 text-neutral-950" name="password" onChange={changeField} value={form.password} /></label>
      </div>
      <button className="mt-6 w-full bg-neutral-950 px-4 py-3 text-sm font-semibold text-white disabled:bg-neutral-300" disabled={loading} type="submit">{loading ? "Procesando..." : isRegister ? "Crear cuenta" : "Ingresar"}</button>
    </form>
  );
}
