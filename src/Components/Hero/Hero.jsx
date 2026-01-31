import React from "react";
import { useTranslation } from "react-i18next";
import "./Hero.css";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="container">
        <div className="hero__wrapper">
          <div className="hero__content">
            <h1>
              {t("hero.title1")} <br />
              {t("hero.title2")} <br />
              <span>{t("hero.titleHighlight")}</span>
            </h1>

            <p>{t("hero.text")}</p>
          </div>
          <div className="hero__form">
            <form>
              <input type="email" placeholder={t("hero.email")} />
              <input type="text" placeholder={t("hero.company")}/>

              <select>
                <option>{t("hero.companySize")}</option>
                <option>1-10</option>
                <option>10-50</option>
                <option>50+</option>
              </select>

              <select>
                <option>{t("hero.budget")}</option>
                <option>$1k - $5k</option>
                <option>$5k - $10k</option>
                <option>$10k+</option>
              </select>

              <button>{t("hero.btn")}</button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
