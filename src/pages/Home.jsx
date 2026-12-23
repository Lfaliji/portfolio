import { Link } from "react-router";

import dictionaryApp from "../assets/images/dictionary-search-engine.png";
import weatherApp from "../assets/images/weather-search-engine.png";
import responsiveLandingPageApp from "../assets/images/responsive-landing-page.png";
import responsivePortfolioApp from "../assets/images/responsive-portfolio.png";
import challengeGeneratorApp from "../assets/images/ai-daily-challenge-generator.png";
import worldClockApp from "../assets/images/world-clock.png";
import "./Home.css";

export default function Home() {
  return (
    <div className="Home">
      <header className="px-3">
        <h2 className="mt-3">👋🏽 Hi, I am</h2>
        <h1>Chadia Lfaliji</h1>
        <h3>A Junior Front-end Developer, based in Belgium</h3>
      </header>
      <main>
        <div className="navigation-links d-flex flex-nowrap justify-content-center gap-3 gap-md-5 px-3 my-4 my-md-5">
          <Link
            to="/contact"
            className="contact btn btn-light"
            title="Contact Chadia Lfaliji"
          >
            Contact me
          </Link>
          <Link
            to="/about"
            className="about btn btn-light"
            title="About Chadia Lfaliji"
          >
            About me
          </Link>
        </div>
        <section className="project-preview container px-4 px-md-3">
          <h2 className="text-center">My development journey👩🏽‍💻</h2>

          <p className="text-center mb-5">
            🔎Explore a selection of projects that I have built during my
            SheCodes front-end development programme
          </p>

          <div className="row g-5 g-md-4">
            <div className="col-12 col-md-6 col-lg-4">
              <h3>Dictionary Search Engine</h3>
              <Link to="/projects#dictionary">
                <img
                  src={dictionaryApp}
                  alt="Dictionary Search Engine screenshot"
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <h3>Weather Search Engine</h3>
              <Link to="/projects#weather">
                <img
                  src={weatherApp}
                  alt="Weather Search Engine screenshot"
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <h3>Responsive Landing Page</h3>
              <Link to="/projects#landingpage">
                <img
                  src={responsiveLandingPageApp}
                  alt="Responsive Landing Page screenshot"
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <h3>Responsive Portfolio</h3>
              <Link to="/projects#portfoliopage">
                <img
                  src={responsivePortfolioApp}
                  alt="Responsive Portfolio screenshot"
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <h3>AI Daily Challenge Generator</h3>
              <Link to="/projects#challenge">
                <img
                  src={challengeGeneratorApp}
                  alt="AI Daily Challenge Generator screenshot"
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <h3>World Clock</h3>
              <Link to="/projects#clock">
                <img
                  src={worldClockApp}
                  alt="World Clock screenshot"
                  className="img-fluid rounded project-image"
                />
              </Link>
            </div>
          </div>

          <div className="text-center my-5">
            <Link
              to="/projects"
              className="btn btn-dark"
              title="Explore my front-end development projects"
            >
              View project details & live demos
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
