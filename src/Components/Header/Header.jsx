import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <header className='header'>
      <div className="container">
        <div className="header__container">

          <h1 className='header__title'>Omega</h1>

          <nav className={`header__nav ${menuOpen ? "active" : ""}`}>
            <ul className='header__list'>
              <li><a href="#">{t("header.demos")}</a></li>
              <li><a href="#">{t("header.pages")}</a></li>
              <li><a href="#">{t("header.support")}</a></li>
            </ul>

            <button className='btn'>{t("header.btn")}</button>
          </nav>

          <div className="header__actions">
            <select
              className="lang"
              onChange={(e) => changeLang(e.target.value)}
            >
              <option value="en">EN</option>
              <option value="uz">UZ</option>
              <option value="ru">RU</option>
            </select>
            <div
              className={`burger ${menuOpen ? "open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
