import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navigation.css";

const Navigation: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="navigation" role="navigation" aria-label="Main navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🛍️ Product Dashboard
        </Link>
        <div className="nav-links">
          <Link
            to="/"
            className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
          >
            Products
          </Link>
          <Link
            to="/favorites"
            className={`nav-link ${
              location.pathname === "/favorites" ? "active" : ""
            }`}
          >
            Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
