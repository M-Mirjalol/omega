import React from 'react'
import { useTranslation } from "react-i18next"
import sss from "./images/img.png" 
import "./Main.css"

const Main = () => {
  const { t } = useTranslation()

  return (
    <main className="main">
      <div className="container">
        <div className="main__content">
          {/* Chap tomonda rasm qismi */}
          <div className="main__image-wrapper">
             <div className="oval-bg"></div> {/* Orqadagi to'q ko'k aylana */}
             <img src={sss} alt="Hero" className="main__hero-img" />
          </div>

          {/* O'ng tomonda matn qismi */}
          <div className="main__text-block">
            <span className="badge">{t("main.link")}</span>
            <h1>{t("main.title")}</h1>
            <p>{t("main.text")}</p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Main