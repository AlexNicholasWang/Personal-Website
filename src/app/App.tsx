import { useState } from "react";
import { BrainCircuit, BriefcaseBusiness, Github, Linkedin, Mail, Moon, Sun } from "lucide-react";
import { additionalResearch, awards, coursework, experience, featuredResearch, projects, skills } from "./profile";

const EMAIL = "alexwang770@ucla.edu";
const sections = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "work", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "miscellaneous", label: "Misc." },
];

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === "dark" ? "dark" : "light");

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // The toggle still works when browser storage is unavailable.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme}
      aria-label="Dark mode" aria-pressed={theme === "dark"} title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
      {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </button>
  );
}

function ResearchIllustration({ type }: { type: "flow" | "graph" | "vision" }) {
  return (
    <svg className="research-illustration" data-type={type} viewBox="0 0 200 132" fill="none" aria-hidden="true">
      {type === "flow" && <>
        <path className="diagram-grid" d="M24 26h152M24 46h152M24 66h152M24 86h152M24 106h152M44 20v92M72 20v92M100 20v92M128 20v92M156 20v92" />
        <path className="diagram-axis" d="M24 20v92h152" />
        <path className="diagram-secondary" d="M24 94h18V83h26V68h20V59h29V43h28V36h31" />
        <path className="diagram-primary" d="M24 103h31V92h23V77h27V72h24V57h22V47h25" />
        <circle className="diagram-point" cx="151" cy="47" r="4" />
      </>}
      {type === "graph" && <>
        <path className="diagram-secondary" d="M100 22 139 35 155 67 139 97 100 110 61 97 45 67 61 35ZM100 22v88M61 35l78 62M139 35 61 97M45 67h110M45 67l94-32M61 97l94-30" />
        <path className="diagram-primary" d="M61 35 45 67 100 67 139 35 155 67" />
        {[[100,22],[139,35],[155,67],[139,97],[100,110],[61,97],[45,67],[61,35],[100,67]].map(([x,y]) =>
          <circle key={x + "," + y} className="diagram-point" cx={x} cy={y} r="4" />)}
      </>}
      {type === "vision" && <>
        <rect className="diagram-secondary" x="29" y="43" width="48" height="48" rx="5" />
        <path className="diagram-grid" d="M45 43v48m16-48v48M29 59h48M29 75h48" />
        <path className="diagram-secondary" d="M77 51l33 15m-33 17 33-17m12 0 31-25m-31 25h31m-31 0 31 25" />
        <path className="diagram-primary" d="M77 67h33m12-1h31" />
        <circle className="diagram-point" cx="116" cy="66" r="7" />
        {[41,66,91].map(y => <rect key={y} className="diagram-point" x="153" y={y-4} width="18" height="8" rx="3" />)}
      </>}
    </svg>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#top">Alexander Wang</a>
          <nav aria-label="Main navigation">
            {sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main className="wrap" id="main" tabIndex={-1}>
        <section className="intro" id="about" aria-labelledby="name">
          <img className="portrait" src={`${import.meta.env.BASE_URL}logo.jpg`} alt="Portrait of Alexander Wang" width="350" height="350" fetchPriority="high" />
          <div className="intro-copy">
            <h1 id="name">Alexander Wang</h1>
            <p className="subtitle">Mathematics of Computation at <a href="https://www.ucla.edu/">UCLA</a></p>
            <p>I’m an undergraduate at UCLA interested in optimization, reinforcement learning, and how reasoning models learn new behaviors. My research spans machine learning, spectral graph theory, and mathematical finance.</p>
            <p>In UCLA’s Mathematical &amp; Statistical Finance Group, I study how to separate components of equity order flow for return forecasting. I’ve also worked on multimodal model efficiency with StarAI and studied random walks and expander graphs through UCLA’s Directed Reading Program and at the University of Delaware.</p>
            <p>Previously, I was a quantitative developer intern at Manispace Capital, where I built tools for backtesting trading strategies around news events. Outside the lab, I started <a href="https://github.com/AlexNicholasWang/LAPokerbots">LA Pokerbots</a>, a student competition for poker-playing AI agents.</p>
            <ul className="pills" id="contact" aria-label="Contact and profiles">
              <li><a className="pill" href={`mailto:${EMAIL}`}><Mail size={15} aria-hidden="true" /> Email</a></li>
              <li><a className="pill" href="https://github.com/AlexNicholasWang"><Github size={15} aria-hidden="true" /> GitHub</a></li>
              <li><a className="pill" href="https://www.linkedin.com/in/alexwang67/"><Linkedin size={15} aria-hidden="true" /> LinkedIn</a></li>
            </ul>
          </div>
        </section>

        <section className="section" id="research" aria-labelledby="research-title">
          <h2 id="research-title">Selected Research</h2>
          <ul className="entry-list">
            {featuredResearch.map(({ title, group, advisor, description, illustration }) => (
              <li className="research-entry entry" key={title}>
                <ResearchIllustration type={illustration} />
                <div>
                  <h3>{title}</h3>
                  <p className="entry-meta">{group} · {advisor}</p>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
          <details>
            <summary>More research experience</summary>
            <ul className="entry-list disclosure">
              {additionalResearch.map(({ title, group, advisor, description }) => (
                <li className="entry" key={title}>
                  <h3>{title}</h3>
                  <p className="entry-meta">{group} · {advisor}</p>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section className="section" id="work" aria-labelledby="experience-title">
          <h2 id="experience-title">Industry Experience</h2>
          <ul className="entry-list">
            {experience.map(({ company, initials, role, date, place, description }) => (
              <li className="experience-entry entry" key={company}>
                <span className="organization-mark" aria-hidden="true">{initials}</span>
                <div>
                  <h3>{company}</h3>
                  <p className="entry-role">{role}</p>
                  <p className="entry-meta">{date} · {place}</p>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Selected Projects</h2>
          <ul className="entry-list">
            {projects.slice(0, 4).map(({ name, kind, description, url }, i) => (
              <li className="experience-entry entry" key={name}>
                <span className="organization-mark" aria-hidden="true">{i === 0 || i === 1 ? <BrainCircuit size={23} /> : <BriefcaseBusiness size={21} />}</span>
                <div>
                  <h3><a href={url}>{name}</a></h3>
                  <p className="entry-meta">{kind}</p>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
          <details>
            <summary>More projects</summary>
            <ul className="entry-list disclosure">
              {projects.slice(4).map(({ name, kind, description, url }) => (
                <li className="entry" key={name}>
                  <h3><a href={url}>{name}</a></h3>
                  <p className="entry-meta">{kind}</p>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section className="section" id="miscellaneous" aria-labelledby="misc-title">
          <h2 id="misc-title">Miscellaneous</h2>
          <div className="education" id="education">
            <h3>University of California, Los Angeles</h3>
            <p>B.S. in Mathematics of Computation · Expected June 2028</p>
          </div>
          <details>
            <summary>Coursework, skills, and honors</summary>
            <div className="disclosure background">
              <h3>Coursework</h3>
              <p>{coursework.join(", ")}.</p>
              <h3 id="skills">Technical skills</h3>
              <dl>{skills.map(({ group, items }) => <div key={group}><dt>{group}</dt><dd>{items}</dd></div>)}</dl>
              <h3>Honors</h3>
              <ul className="honors">{awards.map(award => <li key={award}>{award}</li>)}</ul>
            </div>
          </details>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p>© {new Date().getFullYear()} Alexander Wang</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
