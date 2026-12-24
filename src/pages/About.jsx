import "./About.css";
import profilePhoto from "../assets/images/profile-picture.jpg";

export default function About() {
  return (
    <main className="About container px-4 px-md-3 py-4 py-md-5">
      <title>About Me | Chadia Lfaliji</title>
      <section className="row align-items-start g-4 g-md-5 mb-5">
        <div className="col-md-8">
          <h1>About me</h1>
          <p>
            I am a junior front-end developer based in Belgium, with a
            background in multilingual communication.
          </p>

          <p>
            I have always enjoyed learning new languages to express ideas and
            connect with others. To me, coding is another language — one that
            brings ideas to life through technology.
          </p>

          <p>
            Through SheCodes, I have developed practical skills in building
            responsive and interactive web applications. I enjoy combining
            creativity with logical thinking, exploring new technologies and
            challenging myself.
          </p>

          <p>
            I am eager to continue learning, collaborate with experienced
            developers and grow professionally in front-end development.
          </p>
        </div>

        <div className="col-md-4">
          <img
            src={profilePhoto}
            alt="Chadia Lfaliji"
            className="profile-photo img-fluid"
          />
        </div>
      </section>

      <section className="technical-toolkit">
        <h2 className="mb-2">My technical toolkit</h2>

        <div className="row g-4">
          <div className="col-md-6">
            <h3>Front-end development</h3>

            <ul className="technology-list">
              <li>HTML + CSS</li>
              <li>JavaScript (ES6+)</li>
              <li>React</li>
              <li>React Router</li>
              <li>Bootstrap</li>
            </ul>
          </div>

          <div className="col-md-6">
            <h3>Development tools & deployment</h3>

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
            <h3>Web development practices</h3>

            <ul className="technology-list">
              <li>Responsive web design</li>
              <li>REST APIs</li>
              <li>AI API integration</li>
              <li>SEO optimization</li>
            </ul>
          </div>

          <div className="col-md-6">
            <h3>Additional knowledge</h3>

            <ul className="technology-list">
              <li>Python basics</li>
              <li>Data visualization</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
