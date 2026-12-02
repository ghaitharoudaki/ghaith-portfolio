import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  CodeXml,
  GraduationCap,
  Languages,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Ufo3dShape from "./components/Ufo3dShape";

const RESUME_URL = "/Ghaith_Aroudaki_Resume.pdf";
const EMAIL = "ghaitharoudaki11@gmail.com";
const PHONE_DISPLAY = "+963 969 263 000";
const PHONE_HREF = "tel:+963969263000";

const stats = [
  { value: "2", label: "Startups co-founded" },
  { value: "3", label: "Live production apps" },
  { value: "2025", label: "Shipping client work since" },
];

const projects = [
  {
    title: "SA Studio",
    type: "Client work · Commerce catalog",
    year: "Live",
    description:
      "Multi-page catalog for a luxury fabric and wallpaper distributor, with collection and product-detail pages backed by a Supabase content system and Cloudinary media.",
    tech: ["React", "Supabase", "Cloudinary", "Vercel"],
    live: "https://sastudio-sy.com",
    github: "https://github.com/ghaitharoudaki/sa-studio",
  },
  {
    title: "ThreatLens",
    type: "Security · URL threat analyzer",
    year: "2025",
    description:
      "Full-stack app that turns raw VirusTotal API signals into a clear threat report, with scan history and real-time results.",
    tech: ["React", "Node.js", "VirusTotal API", "Vercel"],
    live: "https://threatlens-io.vercel.app",
    github: "https://github.com/ghaitharoudaki/threatlens",
  },
  {
    title: "Security Header Grader",
    type: "Developer tool",
    year: "2025",
    description:
      "Grades any website's HTTP security headers with per-header feedback and a side-by-side comparison of two sites.",
    tech: ["React", "Express", "Railway"],
    live: "https://security-grader.vercel.app",
    github: "https://github.com/ghaitharoudaki/security-grader",
  },
  {
    title: "Red Phoenix",
    type: "Enterprise operations platform",
    status: "In progress",
    description:
      "Operations platform for a China-based firm covering procurement, quality assurance and international logistics, built at Crewly.",
    tech: ["React", "Next.js", "Supabase"],
  },
  {
    title: "Winkit",
    type: "Mobile app · Reservations",
    status: "In development",
    description:
      "Bilingual English/Arabic app for Syria: restaurant reservations, group booking and AI \u201cdigital twins\u201d powered by LLM agents.",
    tech: ["Expo", "React Native", "Supabase", "LLM integration"],
  },
];

const skillGroups = [
  {
    title: "Frontend & Mobile",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS", "Vite", "Expo (React Native)"],
  },
  {
    title: "Backend & Data",
    skills: ["Node.js", "Express", "Supabase (Postgres, Auth)", "REST APIs", "Webhooks", "CyberSource", "Zoho", "Cloudinary"],
  },
  {
    title: "Tools & AI",
    skills: ["Git & GitHub", "Vercel", "Railway", "Figma", "GitHub Copilot", "Lovable", "Agent-assisted development"],
  },
  {
    title: "Languages",
    skills: ["Arabic \u2014 native", "English \u2014 fluent", "German \u2014 basic"],
  },
];

const experience = [
  {
    date: "2026 \u2014 Now",
    role: "Co-Founder & Software Engineer",
    place: "Crewly",
    link: "https://crewlytech.com",
    points: [
      "Co-founded a software studio delivering web apps and custom software for clients; owns architecture, UI and deployment.",
      "Building Red Phoenix, an enterprise operations platform for a China-based firm handling procurement, QA and international logistics.",
    ],
    tech: ["React", "Next.js", "Supabase", "Vercel"],
  },
  {
    date: "2026 \u2014 Now",
    role: "Co-Founder & Full-Stack Developer",
    place: "Winkit \u00b7 in development",
    points: [
      "Bilingual (English/Arabic) app for Syria: restaurant reservations, group booking and AI \u201cdigital twins\u201d.",
      "LLM integration powers the agent features on top of a Supabase backend.",
    ],
    tech: ["Expo", "React Native", "Supabase", "Vercel", "LLMs"],
  },
  {
    date: "2026",
    role: "Full-Stack Developer (Contract)",
    place: "Toute \u00b7 Textile e-commerce",
    points: [
      "Owned integrations on a Supabase e-commerce platform: The Net Global courier (Lebanon), Zoho Books / Inventory / CRM and a custom quote-request flow.",
      "Ran end-to-end order QA and CyberSource webhook testing; delivered via GitHub PRs and a written test report.",
    ],
    tech: ["Supabase", "Zoho", "CyberSource", "Webhooks"],
  },
  {
    date: "2025 \u2014 Now",
    role: "Freelance Full-Stack Web Developer",
    place: "Self-employed \u00b7 MENA region",
    points: [
      "Builds responsive sites and web apps for regional clients, from requirements to launch.",
      "Launched SA Studio, a multi-page catalog for a luxury fabric and wallpaper distributor.",
    ],
    link: "https://sastudio-sy.com",
    linkLabel: "sastudio-sy.com",
    tech: ["React", "Supabase", "Cloudinary"],
  },
  {
    date: "Aug \u2014 Sep 2022",
    role: "Finance & Operations Intern",
    place: "Chocolate Bar",
    points: ["200-hour rotation across Finance, HR and Supply Chain Management."],
  },
];

const education = {
  degree: "B.Sc. Information Technology & Software Engineering",
  institution: "Syrian Private University",
  period: "2023 \u2014 2028",
  note: "Expected graduation 2028",
  coursework: ["Software development", "Data structures", "Algorithms", "Cybersecurity fundamentals"],
};

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

function SectionTitle({ index, children, detail }) {
  return (
    <div className="section-title">
      <span className="section-index">{index}</span>
      <div>
        <h2>{children}</h2>
        {detail && <p>{detail}</p>}
      </div>
    </div>
  );
}

function ArrowLink({ href, children, download = false }) {
  if (!href) return null;
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download || undefined}
      className="arrow-link"
    >
      {children}
      {download ? <Download size={14} strokeWidth={1.8} /> : <ArrowUpRight size={15} strokeWidth={1.8} />}
    </a>
  );
}

const inView = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-60px" },
  variants: reveal,
};

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-backdrop" aria-hidden="true" />
      <motion.div
        className="hero-copy"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.11 } } }}
      >
        <motion.p className="hero-kicker" variants={reveal}>
          <span className="status-dot" aria-hidden="true" />
          Full-stack web developer <span>·</span> React, TypeScript &amp; Node.js
        </motion.p>
        <motion.h1 variants={reveal}>
          Ghaith
          <br />
          <em>Aroudaki</em>
        </motion.h1>
        <motion.div className="hero-rule" variants={reveal}>
          <span />
          <span />
          <span />
        </motion.div>
        <motion.p className="hero-intro" variants={reveal}>
          I ship production apps end to end, from database and integrations to
          UI and deployment. Co-founder of <strong>Crewly</strong> and{" "}
          <strong>Winkit</strong>.
        </motion.p>
        <motion.div className="hero-actions" variants={reveal}>
          <a href="#projects" className="button button-primary">
            See the work <ArrowDownRight size={17} />
          </a>
          <a href={RESUME_URL} className="button button-ghost" download>
            Download résumé <Download size={15} />
          </a>
        </motion.div>
        <motion.dl className="hero-stats" variants={reveal}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
      <div className="hero-corner hero-corner-bottom">
        <MapPin size={12} /> Damascus, Syria
      </div>
      <Ufo3dShape />
    </section>
  );
}

function Summary() {
  return (
    <section id="summary" className="section section-paper">
      <div className="section-grid">
        <SectionTitle index="01">Summary</SectionTitle>
        <div className="summary-layout">
          <motion.p className="summary-statement" {...inView}>
            I build the whole product, not just the screen.
          </motion.p>
          <motion.div className="summary-notes" {...inView}>
            <p>
              Full-stack web developer and IT &amp; Software Engineering student.
              I work in React, TypeScript, Node.js and Supabase, own client
              integrations like Zoho and CyberSource, and bring a security focus
              to everything I ship.
            </p>
            <div className="summary-facts">
              <div><MapPin size={15} /> Damascus, Syria</div>
              <div><GraduationCap size={15} /> Syrian Private University · 2028</div>
              <div><Languages size={15} /> Arabic · English · German</div>
              <div><ShieldCheck size={15} /> Security-minded engineering</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section section-cobalt">
      <div className="section-grid">
        <SectionTitle index="02" detail="Founding, contracting and freelancing since 2025.">
          Experience
        </SectionTitle>
        <ol className="experience-list">
          {experience.map((item) => (
            <motion.li key={item.role} className="experience-row" {...inView}>
              <span className="experience-date">{item.date}</span>
              <div className="experience-body">
                <div className="experience-head">
                  <h3>{item.role}</h3>
                  <p className="experience-place">
                    {item.place}
                    {item.link && (
                      <>
                        {" · "}
                        <a href={item.link} target="_blank" rel="noopener noreferrer">
                          {item.linkLabel || item.link.replace("https://", "")}
                          <ArrowUpRight size={13} />
                        </a>
                      </>
                    )}
                  </p>
                </div>
                <ul className="experience-points">
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                {item.tech && (
                  <div className="project-tech">
                    {item.tech.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section section-paper">
      <div className="section-grid">
        <SectionTitle index="03" detail="Selected work. Live links and source where available.">
          Things I&apos;ve built
        </SectionTitle>
        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article key={project.title} className="project-row" {...inView}>
              <div className="project-meta">
                <span>{String(index + 1).padStart(2, "0")}</span>
                {project.status ? (
                  <span className="project-status">{project.status}</span>
                ) : (
                  <span>{project.year}</span>
                )}
              </div>
              <div className="project-main">
                <p className="project-type">{project.type}</p>
                <h3>
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
              </div>
              <div className="project-links">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`}>
                    Live <ArrowUpRight size={15} />
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code on GitHub`}>
                    Code <CodeXml size={14} />
                  </a>
                )}
                {!project.live && !project.github && (
                  <span className="project-private"><Lock size={13} /> Private build</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechnicalSkills() {
  return (
    <section id="skills" className="section section-ink">
      <div className="section-grid">
        <SectionTitle index="04" detail="A practical stack, organized by how I use it.">
          Technical skills
        </SectionTitle>
        <div className="skills-table">
          {skillGroups.map((group, index) => (
            <motion.div className="skill-row" key={group.title} {...inView}>
              <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section section-slate">
      <div className="section-grid">
        <SectionTitle index="05" detail="The foundation behind the work.">
          Education
        </SectionTitle>
        <motion.article className="education-row" {...inView}>
          <span className="experience-date">{education.period}</span>
          <div className="experience-body">
            <div className="experience-head">
              <h3>{education.degree}</h3>
              <p className="experience-place">{education.institution} · {education.note}</p>
            </div>
            <p className="education-label">Coursework</p>
            <div className="project-tech">
              {education.coursework.map((course) => <span key={course}>{course}</span>)}
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="section section-coral">
      <div className="section-grid highlight-grid">
        <SectionTitle index="06">Highlight</SectionTitle>
        <motion.article className="highlight" {...inView}>
          <div className="highlight-stamp"><Sparkles size={22} /> 2026</div>
          <div>
            <p className="project-type">Hackathon · AI Voice Character</p>
            <h3>SYNC&apos;26 Hackathon</h3>
            <p>
              Built a live AI voice character for real-time, expressive
              conversation.
            </p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="section section-ink contact-section">
      <div className="section-grid">
        <SectionTitle index="07">Open to the right role</SectionTitle>
        <div className="contact-layout">
          <div>
            <p className="contact-lead">
              Hiring for full‑stack or frontend? Let&apos;s talk.
            </p>
            <div className="contact-actions">
              <a className="button button-coral" href={`mailto:${EMAIL}`}>
                Start a conversation <Mail size={16} />
              </a>
              <a className="button button-outline" href={RESUME_URL} download>
                Résumé PDF <Download size={15} />
              </a>
            </div>
          </div>
          <div className="contact-details">
            <div className="contact-line">
              <span>Email</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email address"}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>
            <div className="contact-line">
              <span>Phone</span>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              <Phone size={15} aria-hidden="true" />
            </div>
            <div className="contact-line">
              <span>Based</span>
              <p>Damascus, Syria · UTC+3</p>
              <MapPin size={15} aria-hidden="true" />
            </div>
            <span className="sr-only" role="status">{copied ? "Email address copied" : ""}</span>
            <div className="contact-socials">
              <ArrowLink href="https://linkedin.com/in/ghaitharoudaki">LinkedIn</ArrowLink>
              <ArrowLink href="https://github.com/ghaitharoudaki">GitHub</ArrowLink>
              <ArrowLink href="https://ghaitharoudaki.me">Website</ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="site">
      <a className="skip-link" href="#summary">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <Summary />
        <Experience />
        <Projects />
        <TechnicalSkills />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
