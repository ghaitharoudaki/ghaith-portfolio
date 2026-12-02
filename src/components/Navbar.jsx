import { Menu, X } from "lucide-react";
import ResumeActions from "./ResumeActions";
import { RESUME_URL } from "../data/resume";
import { useEffect, useState } from "react";

const links = [
  ["01", "Summary", "#summary"],
  ["02", "Experience", "#experience"],
  ["03", "Projects", "#projects"],
  ["04", "Skills", "#skills"],
  ["05", "Education", "#education"],
  ["07", "Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map(([, , href]) => document.querySelector(href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav-shell${scrolled || open ? " nav-scrolled" : ""}`}>
      <a className="nav-mark" href="#top" aria-label="Ghaith Aroudaki, back to top">
        GA
      </a>
      <nav id="primary-nav" className={`nav-links${open ? " nav-open" : ""}`} aria-label="Primary navigation">
        {links.map(([number, label, href]) => (
          <a
            key={label}
            href={href}
            onClick={() => setOpen(false)}
            aria-current={active === href ? "true" : undefined}
          >
            <span>{number}</span>{label}
          </a>
        ))}
        <a className="nav-resume-mobile" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
          <span>↗</span>View résumé
        </a>
        <a className="nav-resume-mobile" href={RESUME_URL} download>
          <span>↓</span>Download résumé
        </a>
      </nav>
      <div className="nav-cta-wrap">
        <ResumeActions variant="nav" compact />
      </div>
      <button
        className="nav-menu"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="primary-nav"
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  );
}
