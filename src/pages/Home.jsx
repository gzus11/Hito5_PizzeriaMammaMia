import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import CardPizza from "../components/CardPizza";


const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const { addToCart } = useContext(CartContext); // Consumo del Contexto para el carrito

  // Función para obtener las pizzas desde el backend
  const getPizzas = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/pizzas"); 
      if (!response.ok) throw new Error("Error al conectar con la API");
      const data = await response.json();
      setPizzas(data);
    } catch (error) {
      console.error("Error fetching pizzas:", error);
    }
  };

  useEffect(() => { 
    getPizzas(); 
  }, []);

  return (
    <>
      {/* 1. Header (Banner) fuera del container para que ocupe todo el ancho */}
     

      <div className="container my-5">
        <div className="row">
          {pizzas.map((pizza) => (
            <div className="col-12 col-md-4 mb-4" key={pizza.id}>
              <CardPizza
                pizza={pizza}
                // Pasamos la función del contexto como prop si tu CardPizza la requiere
                onAdd={() => addToCart(pizza)} 
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home; // Exportación por defecto para evitar errores en App.jsx