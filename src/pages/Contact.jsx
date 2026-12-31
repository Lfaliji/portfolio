import { useTranslation } from "react-i18next";

import "./Contact.css";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="Contact px-4 text-center">
      <title>{t("contact.pageTitle")}</title>
      <h1>{t("contact.heading")} 🤝</h1>
      <p>{t("contact.intro")}</p>
      <div className="row justify-content-center gx-4 gy-3 mt-3">
        <div className="col-md-auto ">
          <a
            href="mailto:chadia.lfaliji@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            chadia.lfaliji@gmail.com
          </a>
        </div>
        <div className="col-md-auto ">
          <a
            href={t("contact.resumeUrl")}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            {t("contact.resume")}
          </a>
        </div>
        <div className="col-md-auto ">
          <a
            href="https://www.linkedin.com/in/chadialfaliji/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            LinkedIn
          </a>
        </div>
        <div className="col-md-auto ">
          <a
            href="https://github.com/Lfaliji?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            GitHub
          </a>
        </div>
        <div className="col-md-auto ">
          <a
            href="https://www.shecodes.io/coders/159456-chadia-lfaliji"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            SheCodes
          </a>
        </div>
      </div>
    </div>
  );
}
