import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CardPizza = ({ pizza }) => {
  const { addToCart } = useContext(CartContext);
  const ingredients = pizza?.ingredients || [];

  return (
    <div className="card w-100 h-100 shadow-sm text-center">
      <img
        src={pizza.img}
        className="card-img-top"
        alt={pizza.name}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body">
        <h4 className="card-title text-capitalize fw-light">
          Pizza {pizza.name}
        </h4>
        <hr />

        <p className="card-text fw-light mb-1">Ingredientes:</p>
        <ul className="list-unstyled small mb-3">
          {ingredients.map((ing) => (
            <li key={ing}>🍕 {ing}</li>
          ))}
        </ul>
        <hr />

        <h5 className="fw-bold mb-3">
          Precio: ${pizza.price.toLocaleString("es-CL")}
        </h5>

        {/* Aquí quitamos el div d-flex justify-content-around 
           y dejamos el botón centrado 
        */}
        <div className="d-grid gap-2">
          <button className="btn btn-dark" onClick={() => addToCart(pizza)}>
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
