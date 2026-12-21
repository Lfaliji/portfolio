import { NavLink } from "react-router";

export default function Navigation() {
  return (
    <nav className="Navigation navbar navbar-expand-lg navbar-light bg-light sticky-top">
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
        </div>
      </div>
    </nav>
  );
}
