import { useTranslation } from "react-i18next";

import "./Footer.css";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="Footer text-center px-3 py-4">
      © {new Date().getFullYear()} | {t("footer.codedBy")}{" "}
      <a
        href="https://www.linkedin.com/in/chadialfaliji/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Chadia Lfaliji
      </a>
      , {t("footer.sourceCode")}{" "}
      <a
        href="https://github.com/Lfaliji/portfolio"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>{" "}
      {t("footer.hostedOn")}{" "}
      <a
        href="https://chadialfaliji.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Netlify
      </a>
      .
    </footer>
  );
}
