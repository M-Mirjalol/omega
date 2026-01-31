
import { useTranslation } from "react-i18next"
import img1 from "./images/1.png"
import img2 from "./images/2.png"
import img3 from "./images/3.png"
import img4 from "./images/4.png"
import img5 from "./images/5.png"
import img6 from "./images/6.png"
import "./Section.css"

const Section = () => {
    const { t } = useTranslation()


    const data = [img1, img2, img3, img4, img5, img6]
    const items = t("section", { returnObjects: true }) || []




    return (
        <section className="section">
            <div className="container">
                <ul className="section__list">
                    {items.map((item, index) => (
                        <li className="section__item" key={index}>
                            <img src={data[index]} alt="" />
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </li>
                    ))}
                </ul>

            </div>
        </section>
    )
}

export default Section
