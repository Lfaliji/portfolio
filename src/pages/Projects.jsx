import { useEffect } from "react";
import { useLocation } from "react-router";

import dictionaryApp from "../assets/images/dictionary-search-engine.png";
import weatherApp from "../assets/images/weather-search-engine.png";
import responsiveLandingPageApp from "../assets/images/responsive-landing-page.png";
import responsivePortfolioApp from "../assets/images/responsive-portfolio.png";
import challengeGeneratorApp from "../assets/images/ai-daily-challenge-generator.png";
import worldClockApp from "../assets/images/world-clock.png";

import "./Projects.css";

export default function Projects() {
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
        <title>Projects | Chadia Lfaliji</title>
        <h1 className="mb-2">Featured projects</h1>
        <p>
          A selection of projects developed during my SheCodes front-end
          development programme, showcasing my technical skills and progression
          as a developer.
        </p>
      </header>

      <main className="mobile-resizing">
        <div className="row project-section align-items-start" id="dictionary">
          <div className="col-md-6 d-none d-md-block">
            <img
              src={dictionaryApp}
              alt="Screenshot of SheCodes dictionary search engine project"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3">Dictionary Search Engine App</h2>

            <p>
              An interactive dictionary application that allows users to explore
              word definitions, pronunciations, synonyms, examples and related
              images through a single search.
            </p>

            <p className="project-technologies mb-4">
              <strong>Technologies:</strong> HTML, CSS, JavaScript, React,
              Bootstrap, Vite, Axios, SheCodes Dictionary API and Pixabay API.
            </p>

            <a
              href="https://dictionary-search-engine-app-react.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title="Launch Dictionary Search Engine App"
            >
              Launch project 🚀
            </a>
          </div>
        </div>

        <hr />

        <div className="row project-section align-items-start" id="weather">
          <div className="col-md-6 d-none d-md-block">
            <img
              src={weatherApp}
              alt="Screenshot of SheCodes weather search engine project"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3">Weather Search Engine App</h2>

            <p>
              An interactive weather application providing real-time weather
              conditions, temperature, local time and multi-day forecasts for
              cities worldwide.
            </p>

            <p className="project-technologies mb-4">
              <strong>Technologies:</strong> HTML, CSS, JavaScript, React,
              Bootstrap, Vite, Axios, SheCodes Weather API, Moment Timezone, TZ
              Lookup and React Animated Weather.
            </p>

            <a
              href="https://weather-app-react-vite-project.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title="Launch Weather Search Engine App"
            >
              Launch project 🚀
            </a>
          </div>
        </div>

        <hr />

        <div className="row project-section align-items-start" id="landingpage">
          <div className="col-md-6 d-none d-md-block">
            <img
              src={responsiveLandingPageApp}
              alt="Screenshot of SheCodes responsive landing page project"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3">Responsive Landing Page App</h2>

            <p>
              A responsive landing page combining modern web design with a
              structured layout, intuitive navigation and a seamless experience
              across different screen sizes.
            </p>

            <p className="project-technologies mb-4">
              <strong>Technologies:</strong> HTML, CSS, CSS Grid, media queries
              and Google Maps embeds, incorporating responsive design, semantic
              HTML and SEO optimization.
            </p>

            <a
              href="https://responsive-travel-project-shecodes.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title="Launch Responsive Landing Page App"
            >
              Launch project 🚀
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
              alt="Screenshot of SheCodes responsive portfolio project"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3">Responsive Portfolio App</h2>

            <p>
              A responsive portfolio website showcasing projects, technical
              skills and professional achievements through a clean and
              accessible interface.
            </p>

            <p className="project-technologies mb-4">
              <strong>Technologies:</strong> HTML, CSS, Bootstrap, Google Fonts
              and Font Awesome, incorporating responsive design, multi-page
              navigation and SEO optimization.
            </p>

            <a
              href="https://responsive-portfolio-nsayi.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title="Launch Responsive Portfolio App"
            >
              Launch project 🚀
            </a>
          </div>
        </div>

        <hr />

        <div className="row project-section align-items-start" id="challenge">
          <div className="col-md-6 d-none d-md-block">
            <img
              src={challengeGeneratorApp}
              alt="Screenshot of SheCodes AI daily challenge generator project"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3">AI Daily Challenge Generator App</h2>

            <p>
              An AI-powered application that generates daily challenges to
              inspire personal growth, creativity and motivation through an
              interactive user experience.
            </p>

            <p className="project-technologies mb-4">
              <strong>Technologies:</strong> HTML, CSS, Vanilla JavaScript,
              Axios and SheCodes AI API, incorporating AI prompt engineering and
              DOM manipulation.
            </p>

            <a
              href="https://daily-challenge-generator.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title="Launch AI Daily Challenge Generator App"
            >
              Launch project 🚀
            </a>
          </div>
        </div>

        <hr />

        <div className="row project-section align-items-start" id="clock">
          <div className="col-md-6 d-none d-md-block">
            <img
              src={worldClockApp}
              alt="Screenshot of SheCodes world clock project"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-12 col-md-6 text-center text-md-start">
            <h2 className="fs-4 mb-3">World Clock App</h2>

            <p>
              A world clock application that allows users to explore the current
              date and time across different cities and time zones worldwide.
            </p>

            <p className="project-technologies mb-4">
              <strong>Technologies:</strong> HTML, CSS, Vanilla JavaScript,
              Moment.js and Moment Timezone, incorporating DOM manipulation,
              event handling and real-time updates.
            </p>

            <a
              href="https://world-clock-beginner-project.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-4 py-2"
              title="Launch World Clock App"
            >
              Launch project 🚀
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
