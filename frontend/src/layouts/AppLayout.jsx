import { Menu, ShoppingBag, X } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useState } from "react";

import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";

const navClass = ({ isActive }) =>
  `border-b pb-1 text-xs font-semibold transition-colors ${isActive ? "border-[var(--color-blue)] text-[var(--color-blue)]" : "border-transparent text-[var(--color-muted)] hover:text-white"}`;

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const isStaff = user?.is_staff === true || user?.is_staff === 1 || user?.is_staff === "true";

  const closeMenu = () => setMenuOpen(false);
  const storeLinks = (
    <>
      <NavLink className={navClass} onClick={closeMenu} to="/catalogo">Catálogo</NavLink>
      {user && <NavLink className={navClass} onClick={closeMenu} to="/pedidos">Mis pedidos</NavLink>}
      {isStaff && <NavLink className={navClass} onClick={closeMenu} to="/panel-admin">Administración</NavLink>}
    </>
  );
  const clubLinks = (
    <>
      <NavLink className={navClass} onClick={closeMenu} to="/quiz">Madridista Quiz</NavLink>
      <NavLink className={navClass} onClick={closeMenu} to="/leyendas">Leyendas</NavLink>
      <NavLink className={navClass} onClick={closeMenu} to="/historia">Historia</NavLink>
      <NavLink className={navClass} onClick={closeMenu} to="/noticias">Noticias</NavLink>
    </>
  );

  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      <div className="border-b border-[var(--color-line)] bg-[#151717] px-4 py-2 text-center text-[11px] font-semibold text-[var(--color-muted)] sm:text-xs">
        Envío gratis en compras mayores a S/ 199
        <Link className="ml-3 text-[var(--color-blue)] underline underline-offset-4" to="/catalogo">Ver colección</Link>
      </div>
      <header className="sticky top-0 z-30 border-b border-[var(--color-line)] bg-[#0d0f10]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button aria-expanded={menuOpen} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} className="p-2 text-white hover:text-[var(--color-blue)] lg:hidden" onClick={() => setMenuOpen(!menuOpen)} type="button">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <Link className="display-face text-base font-black uppercase tracking-[.12em] text-white sm:text-lg" onClick={closeMenu} to="/">Madridista Store</Link>
          </div>
          <nav className="hidden items-center gap-5 lg:flex"><NavLink className={navClass} to="/catalogo">Tienda</NavLink>{clubLinks}{user && <NavLink className={navClass} to="/pedidos">Mis pedidos</NavLink>}{isStaff && <NavLink className={navClass} to="/panel-admin">Administración</NavLink>}</nav>
          <div className="flex items-center gap-3">
            <NavLink aria-label="Abrir carrito" className="relative p-2 text-white hover:text-[var(--color-blue)]" to="/carrito">
              <ShoppingBag size={21} />
              {totalItems > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-blue)] px-1 text-[10px] font-bold text-black">{totalItems}</span>}
            </NavLink>
            {user ? (
              <button className="hidden border border-[var(--color-blue)] px-4 py-2 text-xs font-bold text-[var(--color-blue)] hover:bg-[var(--color-blue)] hover:text-black sm:block" onClick={logout} type="button">Salir</button>
            ) : (
              <NavLink className="hidden border border-[var(--color-blue)] px-4 py-2 text-xs font-bold text-[var(--color-blue)] hover:bg-[var(--color-blue)] hover:text-black sm:block" to="/login">Acceder</NavLink>
            )}
          </div>
        </div>
        {menuOpen && <nav className="border-t border-[var(--color-line)] bg-[#111313] px-6 py-5 lg:hidden"><div className="flex flex-col gap-5">{clubLinks}<div className="border-t border-[var(--color-line)] pt-5">{storeLinks}</div>{user ? <button className="w-fit border border-[var(--color-blue)] px-4 py-2 text-sm font-semibold text-[var(--color-blue)]" onClick={logout} type="button">Salir</button> : <NavLink className="w-fit border border-[var(--color-blue)] px-4 py-2 text-sm font-semibold text-[var(--color-blue)]" onClick={closeMenu} to="/login">Acceder</NavLink>}</div></nav>}
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12"><Outlet /></main>
      <footer className="mt-12 border-t border-[var(--color-line)] bg-[#111313]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-9 text-sm text-[var(--color-muted)] sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          <div><p className="display-face text-lg font-black uppercase tracking-[.08em] text-white">Madridista Store</p><p className="mt-2 max-w-xs">Tienda deportiva académica con catálogo, carrito y pedidos.</p></div>
          <div><p className="font-semibold text-white">Enlaces</p><div className="mt-2 flex gap-4"><Link to="/catalogo">Catálogo</Link><Link to="/carrito">Carrito</Link><Link to="/pedidos">Pedidos</Link></div></div>
          <div><p className="font-semibold text-white">Contacto</p><p className="mt-2">diego.condori@tecsup.edu.pe</p><p>+51 972 496 013</p></div>
        </div>
      </footer>
    </div>
  );
}
