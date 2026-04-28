import { Link } from "react-router-dom";

const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark w-100">
      <div className="container">
        <Link className="navbar-brand text-white" to="/">🍕 Pizzería Mamma Mia!</Link>
        
        <div className="d-flex align-items-center gap-2">
          <Link to="/" className="btn btn-outline-light btn-sm text-white">🏠 Home</Link>
          
          {token ? (
            <>
              <Link to="/profile" className="btn btn-outline-light btn-sm text-white">🔓 Profile</Link>
              <button className="btn btn-outline-light btn-sm text-white">🔒 Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-light btn-sm text-white">🔐 Login</Link>
              <Link to="/register" className="btn btn-outline-light btn-sm text-white">🔐 Register</Link>
            </>
          )}

          {/* Requerimiento Hito 5: Redirige a /cart */}
          <Link to="/cart" className="btn btn-outline-info btn-sm fw-bold">
            🛒 Total: ${total.toLocaleString()}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;