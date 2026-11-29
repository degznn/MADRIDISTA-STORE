import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import CatalogPage from "./pages/CatalogPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import OrdersPage from "./pages/OrdersPage";
import AdminPage from "./pages/AdminPage";
import QuizPage from "./pages/QuizPage";
import LegendsPage from "./pages/LegendsPage";
import HistoryPage from "./pages/HistoryPage";
import CustomizerPage from "./pages/CustomizerPage";
import NewsPage from "./pages/NewsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="catalogo" element={<CatalogPage />} />
        <Route path="carrito" element={<CartPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="registro" element={<RegisterPage />} />
        <Route path="checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
        <Route path="pedidos" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
        <Route path="admin" element={<ProtectedRoute staffOnly><AdminPage /></ProtectedRoute>} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="leyendas" element={<LegendsPage />} />
        <Route path="historia" element={<HistoryPage />} />
        <Route path="personalizador" element={<CustomizerPage />} />
        <Route path="noticias" element={<NewsPage />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Route>
    </Routes>
  );
}
