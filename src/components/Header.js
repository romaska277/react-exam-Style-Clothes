import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AuthContext } from "../context/AuthContext";
import logo from "../assets/images/logo.jpg";

function Header() {
  const { t, i18n } = useTranslation();
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const toggleLanguage = () => {
    const newLang = i18n.language === "ru" ? "en" : "ru";
    i18n.changeLanguage(newLang);
  };

  const handleLogout = () => {
    logout();
    navigate("/register");
  };

  return (
    <header className="header">
      <div className="logo-container">
        <img src={logo} alt="Logo" className="logo" />
        <div className="logo-text">
          <h1>{t("Style & Clothes")}</h1>
          <p>{t("Fashion for everyone")}</p>
        </div>
      </div>

      <nav>
        <ul className="nav-list">
          <li><Link to="/"><i className="fa-solid fa-house"></i> {t("Home")}</Link></li>
          <li><Link to="/shop"><i className="fa-solid fa-shop"></i> {t("Shop")}</Link></li>
          <li><Link to="/contact"><i className="fa-solid fa-envelope"></i> {t("Contact")}</Link></li>
          <li><Link to="/cart"><i className="fa-solid fa-cart-shopping"></i> {t("Cart")}</Link></li>

          {!user && (
            <li><Link to="/register">{t("Register")}</Link></li>
          )}

          {user && (
            <li>
              <button onClick={handleLogout} className="logout-btn">
                {t("Logout")}
              </button>
            </li>
          )}

          {user?.isAdmin && (
            <li><Link to="/history">{t("Purchase History")}</Link></li>
          )}

          <li>
            <button className="lang-btn" onClick={toggleLanguage}>
              {i18n.language.toUpperCase()}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;