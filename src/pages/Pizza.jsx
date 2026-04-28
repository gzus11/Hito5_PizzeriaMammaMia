import imagenNapolitana from "../assets/img/Napolitana.jpg";
import { useEffect, useState } from "react";

const Pizza = () => {
  // 1. Estado para guardar los datos de la pizza (inicia como objeto vacío)
  const [pizza, setPizza] = useState({});

  // 2. Función para obtener la información de la pizza p001
  const getPizza = async () => {
    const response = await fetch("http://localhost:5000/api/pizzas/p001");
    const data = await response.json();
    setPizza(data);
  };

  // 3. useEffect para llamar a la API al cargar el componente
  useEffect(() => {
    getPizza();
  }, []);

  // 4. Renderización de la información
  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card" style={{ width: "25rem" }}>
        <img
          /* src={pizza.img} <-- Comentado: La imagen de la API (Firebase) presenta errores de carga */
          src={imagenNapolitana}
          className="card-img-top"
          alt={pizza.name}
        />
        <div className="card-body">
          <h5 className="card-title text-capitalize">Pizza {pizza.name}</h5>
          <hr />
          {/* Requerimiento Hito 4: Mostrar la descripción */}
          <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
            {pizza.desc}
          </p>
          <p className="fw-bold text-center mt-3">Ingredientes:</p>
          <ul className="ingredientes-lista">
            {pizza.ingredients?.map((ingredient, index) => (
              <li key={index}>🍕 {ingredient}</li>
            ))}
          </ul>
        </div>
        <div className="card-body d-flex justify-content-between align-items-center">
          <h4 className="mb-0">Precio: ${pizza.price?.toLocaleString()}</h4>
          <button className="btn btn-dark">Añadir 🛒</button>
        </div>
      </div>
    </div>
  );
};

export default Pizza;
