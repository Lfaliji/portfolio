import "./Footer.css";

export default function Footer() {
  return (
    <footer className="Footer text-center px-3 py-4">
      © {new Date().getFullYear()} | Coded by{" "}
      <a
        href="https://www.linkedin.com/in/chadialfaliji/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Chadia Lfaliji
      </a>
      , source code available on{" "}
      <a
        href="https://github.com/Lfaliji/portfolio"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>{" "}
      and hosted on{" "}
      <a
        href="https://chadia-lfaliji.netlify.app/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Netlify
      </a>
      .
    </footer>
  );
}
