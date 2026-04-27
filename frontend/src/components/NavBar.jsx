import { Link, useNavigate } from "react-router-dom";
import "./styles/NavBar.css";
import logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  return (
    <header className="navbar">
      <div className="navbar__topbar">
        <p>Agence immobilière de luxe • Achat • Vente • Location</p>
      </div>

      <div className="navbar__container">
        <Link to="/" className="navbar__brand">
          <img src={logo} alt="Aura Casa" className="navbar__logo" />
          <div className="navbar__brand-text">
            <span className="navbar__title">Aura Casa</span>
            <span className="navbar__subtitle">Luxury Real Estate</span>
          </div>
        </Link>

        <nav className="navbar__menu">
          <Link to="/">Accueil</Link>
          <Link to="/biens">Biens</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">À propos</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/bureaux-commerces">bureaux-commerces</Link>
          <Link to="/terrains">Terrains</Link>
          <Link to="/locations">Locations</Link>
        </nav>

        <div className="navbar__actions">
          {!user && (
            <Link to="/login" className="navbar__btn navbar__btn--ghost">
              Connexion
            </Link>
          )}

          {user?.role === "client" && (
            <>
              <Link to="/profile" className="navbar__btn navbar__btn--ghost">
                Mon compte
              </Link>

              <button
                type="button"
                className="navbar__btn navbar__btn--ghost navbar__btn--button"
                onClick={handleLogout}
              >
                Déconnexion
              </button>
            </>
          )}

          {user?.role === "admin" && (
            <>
              <Link
                to="/admin/dashboard"
                className="navbar__btn navbar__btn--ghost"
              >
                Dashboard
              </Link>

              <button
                type="button"
                className="navbar__btn navbar__btn--ghost navbar__btn--button"
                onClick={handleLogout}
              >
                Déconnexion
              </button>
            </>
          )}

          
        </div>
      </div>
    </header>
  );
}