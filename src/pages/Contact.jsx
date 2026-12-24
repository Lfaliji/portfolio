import "./Contact.css";

export default function Contact() {
  return (
    <div className="Contact px-4 text-center">
      <title>Contact | Chadia Lfaliji</title>
      <h1>Let's connect! 🤝</h1>
      <p>
        I am currently seeking junior front-end development opportunities where
        I can apply my skills, contribute to a team and continue growing as a
        developer.
      </p>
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
            href="/documents/resume-chadia-lfaliji.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            Resume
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
