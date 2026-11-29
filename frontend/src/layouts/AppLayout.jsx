import { ShoppingBag } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";

const navClass = ({ isActive }) =>
  `text-sm ${isActive ? "font-semibold text-neutral-950" : "text-neutral-600 hover:text-neutral-950"}`;

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-5">
          <Link className="font-serif text-xl font-bold tracking-tight" to="/">MADRIDISTA STORE</Link>
          <nav className="flex items-center gap-5">
            <NavLink className={navClass} to="/catalogo">Catálogo</NavLink>
            {user ? (
              <>
                <NavLink className={navClass} to="/pedidos">Mis pedidos</NavLink>
                {user.is_staff && <NavLink className={navClass} to="/admin">Administración</NavLink>}
                <button className="text-sm text-neutral-600 hover:text-neutral-950" onClick={logout} type="button">Salir</button>
              </>
            ) : (
              <NavLink className={navClass} to="/login">Ingresar</NavLink>
            )}
            <NavLink aria-label="Carrito" className="relative text-neutral-950" to="/carrito">
              <ShoppingBag size={20} />
              {totalItems > 0 && <span className="absolute -right-3 -top-3 flex h-4 w-4 items-center justify-center rounded-full bg-amber-600 text-[10px] text-white">{totalItems}</span>}
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10"><Outlet /></main>
    </div>
  );
}
