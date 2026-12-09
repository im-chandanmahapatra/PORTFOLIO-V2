import { lazy, Suspense, useEffect, useRef, useState, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  ChartNoAxesColumnIncreasing,
  Code2,
  Compass,
  Cpu,
  FlaskConical,
  Github,
  GraduationCap,
  Layers3,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Pill,
  Sprout,
  Telescope,
  Wrench,
  X,
} from "lucide-react";
import { profile, projects, timeline } from "../portfolio/data";
import { Oreo, CompanionGuide, type OreoState } from "./Companion";
import { investigations } from "./content";
import portrait from "../../assets/v2/chandan-portrait-768.webp";
import portraitSmall from "../../assets/v2/chandan-portrait-480.webp";
import tradevault from "../../assets/v2/tradevault-detail.webp";
import doseloop from "../../assets/v2/doseloop-detail.webp";
import harvestiq from "../../assets/v2/harvestiq-detail.webp";

const ContactForm = lazy(() => import("./ContactForm"));
const A = "/assets/atelier/";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a
      href="/"
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label="Chandan Mahapatra — home"
    >
      <img src={`${A}cm-symbol${light ? "-light" : ""}.svg`} width="65" height="60" alt="" />
      <span>Chandan Mahapatra</span>
    </a>
  );
}

export function Header() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document
      .querySelectorAll("#work, #lab, #about, #contact")
      .forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu) {
        setMenu(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [menu]);
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-inner">
        <Brand />
        <button
          ref={menuButton}
          className="menu-toggle icon-button"
          aria-label={menu ? "Close navigation" : "Open navigation"}
          aria-expanded={menu}
          aria-controls="site-nav"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" aria-label="Main navigation" className={menu ? "is-open" : ""}>
          {[
            ["work", "Work"],
            ["lab", "Lab"],
            ["about", "About"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`/#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
          <a href="/#contact" className="button primary nav-cta" onClick={() => setMenu(false)}>
            Let’s Connect <ArrowUpRight size={17} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Scene({
  name,
  className = "",
  eager = false,
}: {
  name: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <picture className={`scene ${className}`}>
      {name === "atelier" && (
        <source media="(max-width: 600px)" srcSet={`${A}${name}-mobile.webp`} />
      )}
      <img
        src={`${A}${name}.webp`}
        alt=""
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        width={name === "atelier" ? 1400 : 1920}
        height={name === "atelier" ? 933 : 640}
      />
    </picture>
  );
}

function pointerDepth(e: PointerEvent<HTMLElement>) {
  if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches)
    return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`);
  e.currentTarget.style.setProperty("--my", `${-((e.clientY - r.top) / r.height - 0.5) * 4}deg`);
}
function resetDepth(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--mx", "0deg");
  e.currentTarget.style.setProperty("--my", "0deg");
}

function Hero({ openGuide }: { openGuide: () => void }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          Product <b>·</b> Engineering <b>·</b> Research <b>·</b> Ideas
        </p>
        <h1 id="hero-title">
          <span>Built with curiosity.</span>
          <em>Designed with intent.</em>
        </h1>
        <p className="hero-intro">
          I’m Chandan Mahapatra, a product-minded developer and research-led builder from Odisha.
          Turning thoughtful ideas into useful digital experiences.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#work">
            View My Work <ArrowRight size={19} />
          </a>
          <a className="button" href="#lab">
            <FlaskConical size={19} /> Explore Lab
          </a>
        </div>
        <span className="hero-footnote">
          <span /> A little imagination. A lot of intention.
        </span>
      </div>
      <div className="hero-art" onPointerMove={pointerDepth} onPointerLeave={resetDepth}>
        <Scene name="atelier" eager />
        <div className="portrait-mount">
          <img
            className="hero-portrait"
            src={portrait}
            srcSet={`${portraitSmall} 480w, ${portrait} 768w`}
            sizes="(max-width: 600px) 200px, 300px"
            alt="Chandan Mahapatra, wearing a black jacket"
            width="768"
            height="1024"
          />
          <div className="portrait-caption">
            <small>The human behind the ideas.</small>
            <span>Chandan</span>
          </div>
        </div>
        <div className="scene-label">ATELIER / ODISHA, INDIA</div>
        <button
          className="hero-oreo companion-button"
          onClick={openGuide}
          aria-label="Meet OREO, your portfolio guide"
        >
          <span className="oreo-bubble" aria-hidden="true">
            Hello, fellow explorer!
          </span>
          <Oreo state="greeting" />
          <span className="companion-caption">
            Meet OREO <ArrowUpRight size={13} />
          </span>
        </button>
      </div>
    </section>
  );
}

function IdentityStrip() {
  return (
    <div className="identity-strip" aria-label="At a glance">
      {[
        { icon: MapPin, text: "Jeypore, Odisha, India" },
        { icon: Code2, text: "Full-stack development" },
        { icon: GraduationCap, text: "MCA in progress" },
        { icon: Layers3, text: "Research & development" },
        { icon: Lightbulb, text: "Product thinking" },
      ].map(({ icon: Icon, text }) => (
        <span key={text}>
          <Icon size={21} strokeWidth={1.4} />
          {text}
        </span>
      ))}
    </div>
  );
}

function World({ openGuide }: { openGuide: () => void }) {
  const [state, setState] = useState<OreoState>("exploring");
  const destinations = [
    { title: "Build", icon: Wrench, href: "#work", text: "Turn ideas into real, useful products." },
    {
      title: "Explore",
      icon: Compass,
      href: "#lab",
      text: "Experiment, learn, and ask better questions.",
    },
    {
      title: "Grow",
      icon: Sprout,
      href: "#capabilities",
      text: "Connect thoughtful products to lasting value.",
    },
  ];
  return (
    <section className="world" aria-labelledby="world-title">
      <Scene name="world" />
      <div className="world-intro">
        <p className="eyebrow">Welcome to</p>
        <h2 id="world-title">
          Chandan’s
          <br />
          <em>World</em>
        </h2>
        <p>
          A space where ideas become useful products, research opens new possibilities, and
          curiosity keeps the journey going.
        </p>
        <span className="ornament" aria-hidden="true">
          ──── ✦ ────
        </span>
      </div>
      <button
        className="world-oreo companion-button"
        onClick={openGuide}
        aria-label="Explore with OREO"
      >
        <Oreo state={state} />
      </button>
      <svg
        className="journey-path"
        viewBox="0 0 900 200"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 165C120 15 195 190 300 110S480 210 580 95S765 160 900 15" />
        <circle cx="300" cy="110" r="7" />
        <circle cx="580" cy="95" r="7" />
        <circle cx="830" cy="63" r="7" />
      </svg>
      <div className="destinations">
        {destinations.map(({ title, icon: Icon, href, text }, i) => (
          <a
            className={`destination destination-${i}`}
            key={title}
            href={href}
            onMouseEnter={() => setState("curious")}
            onMouseLeave={() => setState("exploring")}
            onFocus={() => setState("curious")}
            onBlur={() => setState("exploring")}
          >
            <Icon size={30} strokeWidth={1.2} />
            <h3>{title}</h3>
            <p>{text}</p>
            <span className="destination-point" aria-hidden="true" />
          </a>
        ))}
      </div>
      <span className="world-coordinate">01 / FOLLOW YOUR CURIOSITY</span>
    </section>
  );
}

const projectArt: Record<string, string> = { tradevault, doseloop, harvestiq };
const projectCopy: Record<string, string> = {
  tradevault: "A trading journal and market intelligence workspace, built for clearer decisions.",
  doseloop: "A calm medication companion for keeping everyday health routines on track.",
  harvestiq: "A crypto portfolio dashboard that makes tax-loss harvesting opportunities readable.",
};
const projectCategory = ["Fintech", "Healthtech", "Fintech"];
const projectIcons = [ChartNoAxesColumnIncreasing, Pill, Layers3];

function Work() {
  const [all, setAll] = useState(false);
  return (
    <section id="work" className="work-section" aria-labelledby="work-title">
      <div className="section-heading">
        <div className="heading-center">
          <p className="eyebrow ruled">Selected work</p>
          <h2 id="work-title">Products I’ve Built</h2>
        </div>
        <button
          className="button all-work"
          onClick={() => setAll(!all)}
          aria-expanded={all}
          aria-controls="earlier-work"
        >
          {all ? "Selected Work" : "View All Work"} <ArrowRight size={18} />
        </button>
      </div>
      <div className="project-grid">
        {projects
          .filter((p) => p.featured)
          .map((p, i) => {
            const Icon = projectIcons[i];
            return (
              <Link
                to="/work/$slug"
                params={{ slug: p.slug }}
                key={p.slug}
                className={`project-card project-${p.slug}`}
                onPointerMove={pointerDepth}
                onPointerLeave={resetDepth}
              >
                <div className="project-visual">
                  <div className="project-tags">
                    <span>{projectCategory[i]}</span>
                    <span>{i === 1 ? "Web app" : "Analytics"}</span>
                  </div>
                  <div className="product-device">
                    <div className="device-bar">
                      <i />
                      <i />
                      <i />
                      <span>{p.name.toLowerCase()}.workspace</span>
                    </div>
                    <img
                      src={projectArt[p.slug]}
                      alt={`${p.name} actual product interface`}
                      width="1200"
                      height="750"
                      loading="lazy"
                    />
                  </div>
                  <div className="device-base" aria-hidden="true" />
                </div>
                <div className="project-body">
                  <span className="project-status">
                    <i />
                    {p.status === "in-progress"
                      ? "In development · Mock backend"
                      : p.status === "completed"
                        ? "Completed project"
                        : "Shipped frontend"}
                  </span>
                  <h3>
                    <Icon strokeWidth={1.4} />
                    {p.name}
                  </h3>
                  <p>{projectCopy[p.slug]}</p>
                  <span className="round-arrow" aria-label={`Read ${p.name} case study`}>
                    <ArrowRight size={22} />
                  </span>
                </div>
              </Link>
            );
          })}
      </div>
      <div id="earlier-work" className="earlier-work" hidden={!all}>
        {projects
          .filter((p) => !p.featured)
          .map((p) => (
            <Link to="/work/$slug" params={{ slug: p.slug }} key={p.slug}>
              <span className="eyebrow">{p.year} / Earlier work</span>
              <h3>{p.name}</h3>
              <p>{p.thesis}</p>
              <ArrowUpRight />
            </Link>
          ))}
      </div>
    </section>
  );
}

function Lab({ openGuide }: { openGuide: () => void }) {
  const icons = [Cpu, Box, Compass, Code2];
  return (
    <section id="lab" className="lab-section" aria-labelledby="lab-title">
      <Scene name="laboratory" />
      <div className="lab-copy">
        <p className="eyebrow">
          <FlaskConical size={22} /> The research lab
        </p>
        <h2 id="lab-title">
          Experiments, Ideas
          <br />
          <em>& Technology Exploration</em>
        </h2>
        <p>
          A working notebook for research, systems, and early-stage ideas — where I explore, learn,
          and turn curiosity into something useful.
        </p>
        <Link className="button primary" to="/research/$slug" params={{ slug: "forecasting" }}>
          Explore the Lab <ArrowRight size={17} />
        </Link>
      </div>
      <button
        className="lab-oreo companion-button"
        onClick={openGuide}
        aria-label="Ask OREO about the research"
      >
        <Oreo state="thinking" />
      </button>
      <div className="lab-notes">
        {investigations.map((entry, i) => {
          const Icon = icons[i];
          return (
            <Link
              className={`lab-note note-${i}`}
              to="/research/$slug"
              params={{ slug: entry.slug }}
              key={entry.slug}
            >
              <span className="note-pin" aria-hidden="true" />
              <Icon size={25} strokeWidth={1.2} />
              <h3>{entry.category}</h3>
              <span>
                {i === 0
                  ? "LightGBM × Prophet"
                  : i === 1
                    ? "Dose state machines"
                    : i === 2
                      ? "Interfaces & architecture"
                      : "LLMs · RAG · MCP"}
              </span>
              <div className="note-diagram" aria-hidden="true">
                {i === 0
                  ? "t−1 → features → forecast"
                  : i === 1
                    ? "planned → taken / skipped"
                    : i === 2
                      ? "view ⇄ state ⇄ service"
                      : "context → model → tools"}
              </div>
              <small>
                {i === 0
                  ? "Completed study"
                  : i === 3
                    ? "Currently learning"
                    : "Implementation note"}{" "}
                <ArrowUpRight size={12} />
              </small>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <figure className="about-photo">
        <img
          src={portraitSmall}
          alt="Authentic portrait of Chandan Mahapatra"
          width="480"
          height="640"
          loading="lazy"
        />
        <figcaption>
          Chandan Mahapatra<span>Always a work in progress.</span>
        </figcaption>
      </figure>
      <div className="about-copy">
        <p className="eyebrow ruled-left">About me</p>
        <h2 id="about-title">
          <em>A builder at heart.</em>
        </h2>
        <p>
          I enjoy building the whole thing — from the interface people click to the database that
          keeps their work safe.
        </p>
        <p>
          Currently a Software Development & AI Intern at AssetMagnets, I’m learning how
          engineering, research, and product decisions come together in real work.
        </p>
        <a className="education-pill" href={profile.resume} target="_blank" rel="noreferrer">
          <GraduationCap size={22} /> Currently pursuing my MCA <ArrowUpRight size={14} />
        </a>
      </div>
      <aside className="about-note">
        <span className="quote-mark" aria-hidden="true">
          ✦
        </span>
        <p>
          Thoughtful software.
          <br />
          Useful questions.
          <br />
          <em>Room to keep growing.</em>
        </p>
        <span className="eyebrow">The spirit of this atelier</span>
      </aside>
      <details className="experience">
        <summary>
          Experience & education{" "}
          <span>
            Open the timeline <ArrowRight size={15} />
          </span>
        </summary>
        <div className="timeline">
          {timeline.map((entry) => (
            <div key={entry.title}>
              <span className="eyebrow">
                {entry.year} / {entry.kind}
              </span>
              <h3>{entry.title}</h3>
              {entry.where && <p>{entry.where}</p>}
              {entry.note && <p>{entry.note}</p>}
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="capabilities" className="capabilities" aria-label="Capabilities">
      <p className="eyebrow ruled">Capabilities</p>
      <div className="capability-grid">
        <a href="#work" className="capability">
          <div className="capability-image build-scene">
            <Scene name="atelier" />
            <Code2 size={48} />
          </div>
          <div>
            <Box size={29} strokeWidth={1.2} />
            <h3>Build</h3>
            <p>Design, develop, and ship useful, user-focused products.</p>
            <div className="tiny-tags">
              <span>Full-stack</span>
              <span>Product dev</span>
              <span>Architecture</span>
            </div>
          </div>
        </a>
        <a href="#lab" className="capability">
          <div className="capability-image explore-scene">
            <Scene name="world" />
            <Telescope size={82} strokeWidth={1.1} />
          </div>
          <div>
            <Compass size={29} strokeWidth={1.2} />
            <h3>Explore</h3>
            <p>Research, experiment, and turn new questions into understanding.</p>
            <div className="tiny-tags">
              <span>AI / ML</span>
              <span>Prototyping</span>
              <span>R&D</span>
            </div>
          </div>
        </a>
        <a href="#contact" className="capability">
          <div className="capability-image grow-scene">
            <Scene name="world" />
            <Sprout size={82} strokeWidth={1.1} />
          </div>
          <div>
            <ChartNoAxesColumnIncreasing size={29} strokeWidth={1.2} />
            <h3>Grow</h3>
            <p>Connect product decisions with people, purpose, and lasting value.</p>
            <div className="tiny-tags">
              <span>Product thinking</span>
              <span>Learning</span>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <Brand light />
      <span>
        Builder <b>·</b> Engineer <b>·</b> Researcher <b>·</b> Creator
      </span>
      <small>© {new Date().getFullYear()} Chandan Mahapatra</small>
      <a href="#top" aria-label="Back to top">
        ↑
      </a>
    </footer>
  );
}

function Contact({ openGuide }: { openGuide: () => void }) {
  const [formOpen, setFormOpen] = useState(false);
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <Scene name="world" />
      <div className="contact-heading">
        <p className="eyebrow">The next chapter</p>
        <h2 id="contact-title">
          <em>
            Let’s build
            <br />
            something meaningful.
          </em>
        </h2>
      </div>
      <div className="contact-copy">
        <p>
          Have an idea, a project, or just want to talk about products, technology, or
          possibilities?
          <br />
          I’d love to hear from you.
        </p>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`} className="button">
            <Mail size={18} />
            {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="button">
            <Linkedin size={18} />
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="button">
            <Github size={18} />
            GitHub
          </a>
        </div>
        <div className="contact-secondary">
          <button
            onClick={() => setFormOpen(!formOpen)}
            aria-expanded={formOpen}
            aria-controls="contact-form"
          >
            {formOpen ? "Close message form" : "Leave a message"} <ArrowUpRight size={14} />
          </button>
          <a href={profile.resume} target="_blank" rel="noreferrer">
            View résumé <ArrowUpRight size={14} />
          </a>
          <button onClick={openGuide}>
            Ask OREO <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
      {formOpen && (
        <div id="contact-form" className="contact-form-wrap">
          <Suspense fallback={<p role="status">Opening the writing desk…</p>}>
            <ContactForm />
          </Suspense>
        </div>
      )}
    </section>
  );
}

export function Atelier() {
  const [guideOpen, setGuideOpen] = useState(false);
  const openGuide = () => setGuideOpen(true);
  useEffect(() => {
    document.documentElement.dataset.atelierReady = "true";
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.target.classList.toggle("in-view", entry.isIntersecting)),
      { rootMargin: "100px" },
    );
    document.querySelectorAll("section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <div id="top" className="atelier">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <div className="page-shell">
          <Hero openGuide={openGuide} />
          <IdentityStrip />
          <World openGuide={openGuide} />
          <Work />
          <Lab openGuide={openGuide} />
          <About />
          <Capabilities />
        </div>
        <Contact openGuide={openGuide} />
      </main>
      <Footer />
      <CompanionGuide open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
