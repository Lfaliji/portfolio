import { Link } from "react-router";
import { useTranslation } from "react-i18next";

import dictionaryApp from "../assets/images/dictionary-search-engine.png";
import weatherApp from "../assets/images/weather-search-engine.png";
import responsiveLandingPageApp from "../assets/images/responsive-landing-page.png";
import responsivePortfolioApp from "../assets/images/responsive-portfolio.png";
import challengeGeneratorApp from "../assets/images/ai-daily-challenge-generator.png";
import worldClockApp from "../assets/images/world-clock.png";
import "./Home.css";

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="Home">
      <header className="px-3">
        <h1>Chadia Lfaliji</h1>
        <h3>{t("home.subtitle")}</h3>
      </header>
      <main>
        <div className="navigation-links d-flex flex-nowrap justify-content-center gap-3 gap-md-5 px-3 my-4 my-md-5">
          <Link
            to="/contact"
            className="contact btn btn-light"
            title={t("home.contactTooltip")}
          >
            {t("home.contactButton")}
          </Link>
          <Link
            to="/about"
            className="about btn btn-light"
            title={t("home.aboutTooltip")}
          >
            {t("home.aboutButton")}
          </Link>
        </div>
        <section className="project-preview container px-4 px-md-3">
          <h2 className="text-center">{t("home.projectsHeading")}</h2>

          <p className="text-center mb-5">🔎{t("home.projectsIntro")}</p>

          <div className="row g-5 g-md-4">
            <div className="col-12 col-md-6 col-lg-4">
              <h3>{t("projects.dictionary.title")}</h3>
              <Link to="/projects#dictionary">
                <img
                  src={dictionaryApp}
                  alt={t("projects.dictionary.alt")}
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <h3>{t("projects.weather.title")}</h3>
              <Link to="/projects#weather">
                <img
                  src={weatherApp}
                  alt={t("projects.weather.alt")}
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <h3>{t("projects.landingpage.title")}</h3>
              <Link to="/projects#landingpage">
                <img
                  src={responsiveLandingPageApp}
                  alt={t("projects.landingpage.alt")}
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <h3>{t("projects.portfoliopage.title")}</h3>
              <Link to="/projects#portfoliopage">
                <img
                  src={responsivePortfolioApp}
                  alt={t("projects.portfoliopage.alt")}
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <h3>{t("projects.challenge.title")}</h3>
              <Link to="/projects#challenge">
                <img
                  src={challengeGeneratorApp}
                  alt={t("projects.challenge.alt")}
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <h3>{t("projects.clock.title")}</h3>
              <Link to="/projects#clock">
                <img
                  src={worldClockApp}
                  alt={t("projects.clock.alt")}
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>
          </div>

          <div className="text-center my-5">
            <Link
              to="/projects"
              className="btn btn-dark"
              title={t("home.projectsTooltip")}
            >
              {t("home.projectsButton")}
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
