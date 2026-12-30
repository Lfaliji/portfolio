import { NavLink } from "react-router";

import "./Navigation.css";

export default function Navigation({ theme, toggleTheme }) {
  return (
    <nav className="Navigation navbar navbar-expand-lg bg-body-tertiary sticky-top">
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/" title="Portfolio">
          Portfolio
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <NavLink className="nav-link" to="/" title="Homepage">
              Home
            </NavLink>

            <NavLink className="nav-link" to="/about" title="About">
              About
            </NavLink>

            <NavLink className="nav-link" to="/projects" title="Projects">
              Projects
            </NavLink>

            <NavLink className="nav-link" to="/contact" title="Contact me">
              Contact
            </NavLink>
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary border-0 ms-lg-auto mt-3 mt-lg-0"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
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
