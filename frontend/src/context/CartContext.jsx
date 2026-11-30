import { createContext, useMemo, useState } from "react";

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (product, selectedSize = null) => {
    setItems((current) => {
      const exists = current.find((item) => item.id === product.id);
      if (exists) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, selectedSize, quantity: Math.min(item.quantity + 1, product.stock) }
            : item,
        );
      }
      return [...current, { ...product, selectedSize, quantity: 1 }];
    });
  };

  const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id));
  const updateQuantity = (id, quantity) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, Math.min(Number(quantity) || 1, item.stock)) }
          : item,
      ),
    );
  };
  const clearCart = () => setItems([]);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const totalAmount = items.reduce((total, item) => total + Number(item.price) * item.quantity, 0);

  const value = useMemo(
    () => ({ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalAmount }),
    [items, totalItems, totalAmount],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
