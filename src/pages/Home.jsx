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
      <header>
        <h2 className="mt-3">👋 Hi, I am</h2>
        <h1>Chadia Lfaliji</h1>
        <h3>🇧🇪 Front-end developer, based in Belgium</h3>
      </header>
      <main>
        <div className="navigation-links mb-5">
          <Link
            to="/contact"
            className="btn btn-light"
            title="Contact Chadia Lfaliji"
          >
            Contact me
          </Link>
          <Link
            to="/about"
            className="btn btn-light"
            title="About Chadia Lfaliji"
          >
            About me
          </Link>
        </div>
        <div className="mobile-resizing">
          <div className="row mb-5">
            <div className="col-sm-6">
              <img
                src={dictionaryApp}
                alt="Screenshot of SheCodes dictionary search engine project"
                className="img-fluid rounded d-none d-md-block"
              />
            </div>
            <div className="col-sm-6">
              <h2 className="text-sm-start">Dictionary Search Engine App</h2>
              <p>
                An interactive dictionary application that allows users to
                explore word definitions, pronunciations, synonyms, examples and
                related images through a single search.{" "}
                <strong>
                  Built with HTML, CSS, JavaScript, React, Bootstrap, Vite,
                  Axios, SheCodes Dictionary API and Pixabay API.
                </strong>
              </p>
              <a
                href="https://dictionary-search-engine-app-react.netlify.app/"
                target=" _blank"
                rel="noopener noreferrer"
                className="btn primary-link w-90 w-sm-auto"
                title="Dictionary Search Engine project"
              >
                Launch Dictionary Search Engine App
              </a>
            </div>
          </div>
          <div className="row mb-5">
            <div className="col-sm-6">
              <h2 className="text-sm-start">Weather Search Engine App</h2>
              <p>
                An interactive weather application providing real-time weather
                conditions, temperature, local time and multi-day forecasts for
                cities worldwide.{" "}
                <strong>
                  Built with HTML, CSS, JavaScript, React, Bootstrap, Vite,
                  Axios, SheCodes Weather API, Moment Timezone, TZ Lookup and
                  React Animated Weather.
                </strong>
              </p>
              <a
                href="https://weather-app-react-vite-project.netlify.app/"
                target=" _blank"
                rel="noopener noreferrer"
                className="btn primary-link w-90 w-sm-auto"
                title="Weather Search Engine Project"
              >
                Launch Weather Search Engine App
              </a>
            </div>
            <div className="col-sm-6">
              <img
                src={weatherApp}
                alt="Screenshot of Shecodes weather search engine project"
                className="img-fluid rounded d-none d-md-block"
              />
            </div>
          </div>
          <div className="row mb-0">
            <div className="col-sm-6">
              <img
                src={responsiveLandingPageApp}
                alt="Screenshot of Shecodes responsive landing page project"
                className="img-fluid rounded d-none d-md-block"
              />
            </div>
            <div className="col-sm-6">
              <h2 className="text-sm-start">Responsive Landing Page App</h2>
              <p>
                A responsive landing page combining modern web design with a
                structured layout, intuitive navigation and a seamless
                experience across different screen sizes.{" "}
                <strong>
                  Built with HTML, CSS, CSS Grid, media queries and Google Maps
                  embeds, incorporating responsive design, semantic HTML and SEO
                  optimization.
                </strong>
              </p>
              <a
                href="https://responsive-travel-project-shecodes.netlify.app/"
                target=" _blank"
                rel="noopener noreferrer"
                className="btn primary-link-yogurt w-90 w-sm-auto mb-100"
                title="Responsive Landing Page Project"
              >
                Launch Responsive Landing Page App
              </a>
            </div>
          </div>
          <br />
          <br />
          <div className="row mb-5">
            <div className="col-sm-6">
              <img
                src={responsivePortfolioApp}
                alt="Screenshot of Shecodes responsive portfolio project"
                className="img-fluid rounded d-none d-md-block"
              />
            </div>
            <div className="col-sm-6">
              <h2 className="text-sm-start">responsive portfolio app</h2>
              <p>
                A responsive portfolio website showcasing projects, technical
                skills and professional achievements through a clean and
                accessible interface.
                <strong>
                  Built with HTML, CSS, Bootstrap, Google Fonts and Font
                  Awesome, incorporating responsive design, multi-page
                  navigation and SEO optimization.
                </strong>
              </p>
              <a
                href="https://responsive-portfolio-nsayi.netlify.app/"
                target=" _blank"
                rel="noopener noreferrer"
                className="btn primary-link w-90 w-sm-auto"
                title="Responsive Portfolio Project"
              >
                Launch Responsive Portfolio App
              </a>
            </div>
          </div>
          <div className="row mb-5">
            <div className="col-sm-6">
              <h2 className="text-sm-start">
                AI Daily Challenge Generator App
              </h2>
              <p>
                An AI-powered application that generates daily challenges to
                inspire personal growth, creativity and motivation through an
                interactive user experience.
                <strong>
                  Built with HTML, CSS, Vanilla JavaScript, Axios and SheCodes
                  AI API, incorporating AI prompt engineering and DOM
                  manipulation.
                </strong>
              </p>
              <a
                href="https://daily-challenge-generator.netlify.app/"
                target=" _blank"
                rel="noopener noreferrer"
                className="btn primary-link w-90 w-sm-auto"
                title="AI Daily Challenge Project"
              >
                Launch AI Daily Challenge Generator App
              </a>
            </div>
            <div className="col-sm-6">
              <img
                src={challengeGeneratorApp}
                alt="Screenshot of Shecodes AI daily challenge generator project"
                className="img-fluid rounded d-none d-md-block"
              />
            </div>
          </div>
          <div className="row mb-0">
            <div className="col-sm-6">
              <img
                src={worldClockApp}
                alt="Screenshot of Shecodes world clock project"
                className="img-fluid rounded d-none d-md-block"
              />
            </div>
            <div className="col-sm-6">
              <h2 className="text-sm-start">World Clock App</h2>
              <p>
                A world clock application that allows users to explore the
                current date and time across different cities and time zones
                worldwide.
                <strong>
                  Built with HTML, CSS, Vanilla JavaScript, Moment.js and Moment
                  Timezone, incorporating DOM manipulation, event handling and
                  real-time updates.
                </strong>
              </p>
              <a
                href="https://world-clock-beginner-project.netlify.app/"
                target=" _blank"
                rel="noopener noreferrer"
                className="btn primary-link-yogurt w-90 w-sm-auto mb-100"
                title="World Clock Project"
              >
                Launch World Clock App
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
