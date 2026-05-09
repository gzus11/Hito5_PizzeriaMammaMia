import { createContext, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Agregar productos al carrito 
  const addToCart = (pizza) => {
    const foundPizza = cart.find((p) => p.id === pizza.id);
    if (foundPizza) {
      setCart(cart.map((p) => 
        p.id === pizza.id ? { ...p, count: p.count + 1 } : p
      ));
    } else {
      setCart([...cart, { ...pizza, count: 1 }]);
    }
  };

  // Incrementar o decrementar productos 
  const updateCount = (id, amount) => {
    setCart(cart.map((p) => 
      p.id === id ? { ...p, count: p.count + amount } : p
    ).filter((p) => p.count > 0)); // Elimina el producto si llega a 0
  };

  // Calcular el total de la compra (Requerimiento 5)
  const totalAmount = cart.reduce((acc, p) => acc + (p.price * p.count), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateCount, totalAmount }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;