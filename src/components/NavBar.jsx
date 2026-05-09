import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { totalAmount } = useContext(CartContext);

  // Cambia a 'false' para ver Login/Register
  const token = true; 

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
               
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link text-white border border-secondary rounded mx-1" to="/">🍕 Home</Link>
            </li>

            {token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-white border border-secondary rounded mx-1" to="/profile">🔓 Profile</Link>
                </li>
                <li className="nav-item">
                  <button className="nav-link text-white border border-secondary rounded mx-1 bg-transparent border-0">🔒 Logout</button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-white border border-secondary rounded mx-1" to="/login">🔐 Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white border border-secondary rounded mx-1" to="/register">🔐 Register</Link>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex">
            <Link to="/cart" className="btn btn-outline-info text-info border-info fw-bold">
              🛒 Total: ${totalAmount.toLocaleString("es-CL")}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;