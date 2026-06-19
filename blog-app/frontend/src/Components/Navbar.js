import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../API/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">BlogSpace</Link>
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        {user?.role === "user" && <NavLink to="/dashboard">Dashboard</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin/dashboard">Admin</NavLink>}
        {!user ? (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register" className="button-link">Register</NavLink>
          </>
        ) : (
          <button className="link-button" onClick={handleLogout}>Logout</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
