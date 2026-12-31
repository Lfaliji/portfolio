import { useTranslation } from "react-i18next";

import "./About.css";
import profilePhoto from "../assets/images/profile-picture.jpg";

export default function About() {
  const { t } = useTranslation();

  return (
    <main className="About container px-4 px-md-3 py-4 py-md-5">
      <title>{t("about.pageTitle")}</title>
      <section className="row align-items-start g-4 g-md-5 mb-5">
        <div className="col-md-8">
          <h1>{t("about.heading")}</h1>
          <p>{t("about.intro")}</p>

          <p>{t("about.background")}</p>

          <p>{t("about.education")}</p>

          <p>{t("about.motivation")}</p>
        </div>

        <div className="col-md-4">
          <img
            src={profilePhoto}
            alt="picture of Chadia Lfaliji"
            className="profile-photo img-fluid"
          />
        </div>
      </section>

      <section className="technical-toolkit">
        <h2 className="mb-2">{t("about.toolkit.heading")}</h2>

        <div className="row g-4">
          <div className="col-md-6">
            <h3>{t("about.toolkit.frontend")}</h3>

            <ul className="technology-list">
              <li>HTML + CSS</li>
              <li>JavaScript (ES6+)</li>
              <li>React</li>
              <li>React Router</li>
              <li>Bootstrap</li>
            </ul>
          </div>

          <div className="col-md-6">
            <h3>{t("about.toolkit.tools")}</h3>

            <ul className="technology-list">
              <li>Git</li>
              <li>GitHub</li>
              <li>VS Code</li>
              <li>Vite</li>
              <li>npm</li>
              <li>Netlify</li>
            </ul>
          </div>

          <div className="col-md-6">
            <h3>{t("about.toolkit.practices")}</h3>

            <ul className="technology-list">
              <li>{t("about.toolkit.responsiveDesign")}</li>
              <li>REST APIs</li>
              <li>{t("about.toolkit.aiIntegration")}</li>
              <li>{t("about.toolkit.seo")}</li>
            </ul>
          </div>

          <div className="col-md-6">
            <h3>{t("about.toolkit.additional")}</h3>

            <ul className="technology-list">
              <li>{t("about.toolkit.python")}</li>
              <li>{t("about.toolkit.dataVisualization")}</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
