import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../components/portfolio/data";
import { Header, Footer } from "../components/atelier/Atelier";
import tradevault from "../assets/v2/tradevault-cover.webp";
import doseloop from "../assets/v2/doseloop-cover.webp";
import harvestiq from "../assets/v2/harvestiq-cover.webp";
import expenses from "../assets/v2/expenseso-cover.webp";
const covers: Record<string, string> = {
  tradevault,
  doseloop,
  harvestiq,
  "expense-tracker": expenses,
};
export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project.name ?? "Project not found"} — Chandan Mahapatra` },
      {
        name: "description",
        content: loaderData?.project.thesis ?? "This project could not be found.",
      },
    ],
    links: loaderData
      ? [
          {
            rel: "canonical",
            href: `https://dev-chandan-portfolio.vercel.app/work/${loaderData.project.slug}`,
          },
        ]
      : [],
  }),
  component: CaseStudy,
});
function CaseStudy() {
  const { project: p } = Route.useLoaderData();
  const index = projects.findIndex((item) => item.slug === p.slug);
  const fields = [
    ["Overview", p.overview],
    ["The problem", p.problem],
    ["Why I built it", p.whyBuilt],
    ["My role", p.role],
    ["The challenge", p.challenges],
    ["The approach", p.solutions],
    ["Deployment & current status", p.deployment],
    ["What I learned", p.learnings],
    ["What comes next", p.future],
  ];
  return (
    <div className="detail-page" id="top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" className="case-main">
        <Link to="/" hash="work" className="text-link">
          ← Back to selected work
        </Link>
        <p className="eyebrow">
          Field notes / {p.number} / {p.year}
        </p>
        <h1>{p.name}</h1>
        <p className="case-thesis">{p.thesis}</p>
        <div className="case-meta">
          <span>{p.status.replace("-", " ")}</span>
          {p.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {p.slug === "tradevault" && (
          <p className="research-note">
            This project is in development. The current backend, authentication and market data are
            simulated. Live feeds and LLM coaching are planned; imagery shows the existing product
            concept.
          </p>
        )}
        {covers[p.slug] && (
          <figure className="case-image">
            <img
              src={covers[p.slug]}
              alt={`${p.name} — existing project artwork from Chandan’s portfolio`}
              width="1200"
              height="750"
            />
            <figcaption>
              Existing project artwork. Interface values are demonstration data, not measured
              product outcomes.
            </figcaption>
          </figure>
        )}
        <div className="case-fields">
          {fields.map(
            ([label, body]) =>
              body && (
                <section className="case-field" key={label}>
                  <h2>{label}</h2>
                  <p>{body}</p>
                </section>
              ),
          )}
          {p.keyLearning && (
            <section className="case-field">
              <h2>A note from the build</h2>
              <p>{p.keyLearning.description}</p>
            </section>
          )}
          {p.highlights && p.slug !== "tradevault" && (
            <section className="case-field">
              <h2>Implementation highlights</h2>
              <ul>
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <div className="case-links">
          {p.github && (
            <a className="button primary" href={p.github} target="_blank" rel="noreferrer">
              {p.slug === "tradevault" ? "View repository" : "Visit GitHub profile"}{" "}
              <ArrowUpRight size={18} />
            </a>
          )}
          {p.liveDemo && (
            <a className="button" href={p.liveDemo} target="_blank" rel="noreferrer">
              Open project <ArrowUpRight size={18} />
            </a>
          )}
          <a className="button" href="/#contact">
            Talk about this project <ArrowUpRight size={18} />
          </a>
        </div>
        <nav className="case-nav" aria-label="More projects">
          {index > 0 && (
            <Link to="/work/$slug" params={{ slug: projects[index - 1].slug }}>
              <span>← Previous project</span>
              <strong>{projects[index - 1].name}</strong>
            </Link>
          )}
          {index < projects.length - 1 && (
            <Link to="/work/$slug" params={{ slug: projects[index + 1].slug }}>
              <span>Next project →</span>
              <strong>{projects[index + 1].name}</strong>
            </Link>
          )}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
