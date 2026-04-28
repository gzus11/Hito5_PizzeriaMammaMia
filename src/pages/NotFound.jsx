import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container text-center mt-5" style={{ minHeight: "70vh" }}>
      <h1 className="display-1">404</h1>
      <h2>¡Ups! Página no encontrada</h2>
      <p className="mt-4">Lo sentimos, la pizza que buscas no está en nuestro horno.</p>
      <Link to="/" className="btn btn-primary mt-3">
        Volver al Inicio 🍕
      </Link>
    </div>
  );
};

export default NotFound;