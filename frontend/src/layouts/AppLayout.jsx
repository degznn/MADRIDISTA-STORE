import { Menu, ShoppingBag, X } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useState } from "react";

import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";

const navClass = ({ isActive }) =>
  `text-sm font-semibold ${isActive ? "text-blue-800" : "text-slate-600 hover:text-blue-800"}`;

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const links = (
    <>
      <NavLink className={navClass} onClick={closeMenu} to="/catalogo">Catálogo</NavLink>
      {user && <NavLink className={navClass} onClick={closeMenu} to="/pedidos">Mis pedidos</NavLink>}
      {user?.is_staff && <NavLink className={navClass} onClick={closeMenu} to="/admin">Administración</NavLink>}
    </>
  );

  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      <div className="bg-[var(--color-navy)] px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
        Envío gratis en compras mayores a S/ 199
        <Link className="ml-3 underline underline-offset-4" to="/catalogo">Ir al catálogo</Link>
      </div>
      <header className="sticky top-0 z-30 border-b border-[var(--color-line)] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button aria-expanded={menuOpen} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} className="rounded-xl p-2 text-[var(--color-navy)] hover:bg-[var(--color-cloud)] lg:hidden" onClick={() => setMenuOpen(!menuOpen)} type="button">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <Link className="display-face text-lg font-bold tracking-tight text-[var(--color-navy)] sm:text-xl" onClick={closeMenu} to="/">Madridista Store</Link>
          </div>
          <nav className="hidden items-center gap-7 lg:flex">{links}</nav>
          <div className="flex items-center gap-3">
            <NavLink aria-label="Abrir carrito" className="relative rounded-xl p-2 text-[var(--color-navy)] hover:bg-[var(--color-cloud)]" to="/carrito">
              <ShoppingBag size={21} />
              {totalItems > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-coral)] px-1 text-[10px] font-bold text-white">{totalItems}</span>}
            </NavLink>
            {user ? (
              <button className="hidden rounded-xl border border-[var(--color-blue)] px-4 py-2 text-sm font-semibold text-[var(--color-blue)] hover:bg-blue-50 sm:block" onClick={logout} type="button">Salir</button>
            ) : (
              <NavLink className="hidden rounded-xl border border-[var(--color-blue)] px-4 py-2 text-sm font-semibold text-[var(--color-blue)] hover:bg-blue-50 sm:block" to="/login">Acceder</NavLink>
            )}
          </div>
        </div>
        {menuOpen && <nav className="border-t border-[var(--color-line)] bg-white px-6 py-5 lg:hidden"><div className="flex flex-col gap-5">{links}{user ? <button className="w-fit rounded-xl border border-[var(--color-blue)] px-4 py-2 text-sm font-semibold text-[var(--color-blue)]" onClick={logout} type="button">Salir</button> : <NavLink className="w-fit rounded-xl border border-[var(--color-blue)] px-4 py-2 text-sm font-semibold text-[var(--color-blue)]" onClick={closeMenu} to="/login">Acceder</NavLink>}</div></nav>}
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12"><Outlet /></main>
      <footer className="mt-12 border-t border-[var(--color-line)] bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-9 text-sm text-[var(--color-muted)] sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          <div><p className="display-face text-lg font-bold text-[var(--color-navy)]">Madridista Store</p><p className="mt-2 max-w-xs">Tienda deportiva académica con catálogo, carrito y pedidos.</p></div>
          <div><p className="font-semibold text-[var(--color-ink)]">Enlaces</p><div className="mt-2 flex gap-4"><Link to="/catalogo">Catálogo</Link><Link to="/carrito">Carrito</Link><Link to="/pedidos">Pedidos</Link></div></div>
          <div><p className="font-semibold text-[var(--color-ink)]">Contacto</p><p className="mt-2">soporte@madridistastore.pe</p><p>+51 900 000 000</p></div>
        </div>
      </footer>
    </div>
  );
}
