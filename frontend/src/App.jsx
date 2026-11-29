import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";
import CatalogPage from "./pages/CatalogPage";
import HomePage from "./pages/HomePage";
import PlaceholderPage from "./pages/PlaceholderPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="catalogo" element={<CatalogPage />} />
        <Route path="carrito" element={<PlaceholderPage title="Carrito" />} />
        <Route path="login" element={<PlaceholderPage title="Ingresar" />} />
        <Route path="registro" element={<PlaceholderPage title="Crear cuenta" />} />
        <Route path="pedidos" element={<PlaceholderPage title="Mis pedidos" />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Route>
    </Routes>
  );
}
