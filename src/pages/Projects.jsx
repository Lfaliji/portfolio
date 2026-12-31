import { useEffect } from "react";
import { useLocation } from "react-router";
import { useTranslation } from "react-i18next";

import dictionaryApp from "../assets/images/dictionary-search-engine.png";
import weatherApp from "../assets/images/weather-search-engine.png";
import responsiveLandingPageApp from "../assets/images/responsive-landing-page.png";
import responsivePortfolioApp from "../assets/images/responsive-portfolio.png";
import challengeGeneratorApp from "../assets/images/ai-daily-challenge-generator.png";
import worldClockApp from "../assets/images/world-clock.png";

import "./Projects.css";

export default function Projects() {
  const { t } = useTranslation();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [hash]);

  return (
    <div className="Projects">
      <header>
        <title>{t("projects.pageTitle")}</title>
        <h1 className="mb-2">{t("projects.heading")}</h1>
        <p>{t("projects.intro")}</p>
      </header>

      <main className="mobile-resizing">
        <div className="row project-section align-items-start" id="dictionary">
          <div className="col-md-6 d-none d-md-block">
            <img
              src={dictionaryApp}
              alt={t("projects.dictionary.alt")}
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3"> {t("projects.dictionary.title")}</h2>

            <p>{t("projects.dictionary.description")}</p>

            <p className="project-technologies mb-4">
              <strong>{t("projects.technologies")}</strong>{" "}
              {t("projects.dictionary.technologies")}
            </p>

            <a
              href="https://dictionary-search-engine-app-react.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title={t("projects.dictionary.launchTooltip")}
            >
              {t("projects.launchButton")} 🚀
            </a>
          </div>
        </div>

        <hr />

        <div className="row project-section align-items-start" id="weather">
          <div className="col-md-6 d-none d-md-block">
            <img
              src={weatherApp}
              alt={t("projects.weather.alt")}
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3">{t("projects.weather.title")}</h2>

            <p>{t("projects.weather.description")}</p>

            <p className="project-technologies mb-4">
              <strong>{t("projects.technologies")}</strong>{" "}
              {t("projects.weather.technologies")}
            </p>

            <a
              href="https://weather-app-react-vite-project.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title={t("projects.weather.launchTooltip")}
            >
              {t("projects.launchButton")} 🚀
            </a>
          </div>
        </div>

        <hr />

        <div className="row project-section align-items-start" id="landingpage">
          <div className="col-md-6 d-none d-md-block">
            <img
              src={responsiveLandingPageApp}
              alt={t("projects.landingpage.alt")}
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3"> {t("projects.landingpage.title")}</h2>

            <p>{t("projects.landingpage.description")}</p>

            <p className="project-technologies mb-4">
              <strong>{t("projects.technologies")}</strong>{" "}
              {t("projects.landingpage.technologies")}
            </p>

            <a
              href="https://responsive-travel-project-shecodes.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title={t("projects.landingpage.launchTooltip")}
            >
              {t("projects.launchButton")} 🚀
            </a>
          </div>
        </div>

        <hr />

        <div
          className="row project-section align-items-start"
          id="portfoliopage"
        >
          <div className="col-md-6 d-none d-md-block">
            <img
              src={responsivePortfolioApp}
              alt={t("projects.portfoliopage.alt")}
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3">{t("projects.portfoliopage.title")}</h2>

            <p>{t("projects.portfoliopage.description")}</p>

            <p className="project-technologies mb-4">
              <strong>{t("projects.technologies")}</strong>{" "}
              {t("projects.portfoliopage.technologies")}
            </p>

            <a
              href="https://responsive-portfolio-nsayi.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title={t("projects.portfoliopage.launchTooltip")}
            >
              {t("projects.launchButton")} 🚀
            </a>
          </div>
        </div>

        <hr />

        <div className="row project-section align-items-start" id="challenge">
          <div className="col-md-6 d-none d-md-block">
            <img
              src={challengeGeneratorApp}
              alt={t("projects.challenge.alt")}
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3">{t("projects.challenge.title")}</h2>

            <p>{t("projects.challenge.description")}</p>

            <p className="project-technologies mb-4">
              <strong>{t("projects.technologies")}</strong>{" "}
              {t("projects.challenge.technologies")}
            </p>

            <a
              href="https://daily-challenge-generator.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title={t("projects.challenge.launchTooltip")}
            >
              {t("projects.launchButton")} 🚀
            </a>
          </div>
        </div>

        <hr />

        <div className="row project-section align-items-start" id="clock">
          <div className="col-md-6 d-none d-md-block">
            <img
              src={worldClockApp}
              alt={t("projects.clock.alt")}
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3">{t("projects.clock.title")}</h2>

            <p>{t("projects.clock.description")}</p>

            <p className="project-technologies mb-4">
              <strong>{t("projects.technologies")}</strong>{" "}
              {t("projects.clock.technologies")}
            </p>

            <a
              href="https://world-clock-beginner-project.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title={t("projects.clock.launchTooltip")}
            >
              {t("projects.launchButton")} 🚀
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
