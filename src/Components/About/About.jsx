import React from 'react';
import { useTranslation } from "react-i18next";
import "./About.css";

const About = () => {
    const { t } = useTranslation();

    return (
        <section className='about'>
            <div className='container'>
                <div className='about__content'>
                    <div className='about__text'>
                        <h1>{t("about.title")}</h1>
                        <p>{t("about.text")}</p>
                    </div>
                    <div className='about__video'>
                        <div className="video-wrapper">
                            <iframe
                                src="https://www.youtube.com/embed/6bGPyU68DJU"
                                title="Studenar uchun noutbeklar"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
