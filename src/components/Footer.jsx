import { RESUME_URL } from "../data/resume";

export default function Footer() {
  return (
    <footer className="footer">
      <span>Ghaith Aroudaki · Full-stack web developer</span>
      <div className="footer-links">
        <a href="https://github.com/ghaitharoudaki" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com/in/ghaitharoudaki" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
          View résumé
        </a>
        <a href={RESUME_URL} download>
          Download PDF
        </a>
      </div>
    </footer>
  );
}
