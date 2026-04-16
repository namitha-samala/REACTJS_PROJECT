import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // const clearCart = () => setCart([]);

  const addToCart = (item) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      setCart(cart.map(i =>
        i.id === item.id ? { ...i, qty: i.qty + 1 } : i
      ));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const decreaseQty = (id) => {
    const existing = cart.find(i => i.id === id);
    if (existing.qty === 1) {
      setCart(cart.filter(i => i.id !== id));
    } else {
      setCart(cart.map(i =>
        i.id === id ? { ...i, qty: i.qty - 1 } : i
      ));
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

return (
  <CartContext.Provider 
    value={{ cart, addToCart, decreaseQty, removeFromCart, clearCart }}
  >
    {children}
  </CartContext.Provider>
);
};