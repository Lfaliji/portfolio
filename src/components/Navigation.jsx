import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";

import "./Navigation.css";

export default function Navigation({ theme, toggleTheme }) {
  const { t } = useTranslation();

  return (
    <nav className="Navigation navbar navbar-expand-lg bg-body-tertiary sticky-top">
      <div className="container-fluid">
        <NavLink
          className="navbar-brand"
          to="/"
          title={t("navigation.portfolio")}
        >
          {t("navigation.portfolio")}
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label={t("navigation.toggleNavigation")}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <NavLink
              className="nav-link"
              to="/"
              title={t("navigation.homeTooltip")}
            >
              {t("navigation.home")}
            </NavLink>

            <NavLink
              className="nav-link"
              to="/about"
              title={t("navigation.about")}
            >
              {t("navigation.about")}
            </NavLink>

            <NavLink
              className="nav-link"
              to="/projects"
              title={t("navigation.projects")}
            >
              {t("navigation.projects")}
            </NavLink>

            <NavLink
              className="nav-link"
              to="/contact"
              title={t("home.contactButton")}
            >
              {t("navigation.contact")}
            </NavLink>
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary border-0 ms-lg-auto mt-3 mt-lg-0"
            onClick={toggleTheme}
            aria-label={t("navigation.toggleTheme")}
            title={
              theme === "light"
                ? t("navigation.switchToDark")
                : t("navigation.switchToLight")
            }
          >
            <span className="material-symbols-outlined">
              {theme === "light" ? "dark_mode" : "light_mode"}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
