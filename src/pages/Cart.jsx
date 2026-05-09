import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  // Consumo del Cart Context para mostrar productos (Requerimiento 4) [cite: 14, 19]
  const { cart, updateCount, totalAmount } = useContext(CartContext);

  return (
    <div className="container mt-5">
      <h2>Carrito de compras</h2>
      {cart.map((item) => (
        <div key={item.id} className="d-flex justify-content-between align-items-center py-3 border-bottom">
          <div className="d-flex align-items-center">
            <img src={item.img} width="60" alt={item.name} />
            <h5 className="ms-3 text-capitalize">{item.name}</h5>
          </div>
          <div>
            <span className="me-3">${(item.price * item.count).toLocaleString()}</span>
            {/* Permite agregar y eliminar productos (Requerimiento 4) [cite: 20] */}
            <button className="btn btn-outline-danger btn-sm" onClick={() => updateCount(item.id, -1)}>-</button>
            <span className="mx-2">{item.count}</span>
            <button className="btn btn-outline-primary btn-sm" onClick={() => updateCount(item.id, 1)}>+</button>
          </div>
        </div>
      ))}
      {/* El total debe ser calculado y mostrado (Requerimiento 5)  */}
      <h3 className="mt-4 text-end">Total: ${totalAmount.toLocaleString()}</h3>
      <div className="text-end">
        <button className="btn btn-dark mt-2">Pagar 💳</button>
      </div>
    </div>
  );
};

export default Cart;