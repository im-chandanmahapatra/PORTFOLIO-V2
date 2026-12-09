import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Header, Footer } from "../components/atelier/Atelier";
import { investigations } from "../components/atelier/content";
import { research } from "../components/portfolio/data";
export const Route = createFileRoute("/research/$slug")({
  loader: ({ params }) => {
    const entry = investigations.find((e) => e.slug === params.slug);
    if (!entry) throw notFound();
    return { entry };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.entry.title ?? "Research not found"} — The Research Lab` },
      { name: "description", content: loaderData?.entry.summary ?? "" },
    ],
    links: loaderData
      ? [
          {
            rel: "canonical",
            href: `https://dev-chandan-portfolio.vercel.app/research/${loaderData.entry.slug}`,
          },
        ]
      : [],
  }),
  component: ResearchDetail,
});
function ResearchDetail() {
  const { entry } = Route.useLoaderData();
  const nodes =
    entry.slug === "forecasting"
      ? [
          "Hourly demand",
          "Lag + calendar features",
          "LightGBM / Prophet",
          "Rolling-origin evaluation",
        ]
      : entry.slug === "dose-states"
        ? ["Planned", "Taken / skipped / missed", "Weekly view"]
        : entry.slug === "system-thinking"
          ? ["React interface", "Zustand state", "Mock service"]
          : ["Retrieved context", "Language model", "Tools + evaluation"];
  return (
    <div className="detail-page" id="top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main className="case-main" id="main">
        <Link to="/" hash="lab" className="text-link">
          ← Back to the research lab
        </Link>
        <p className="eyebrow">Research notebook / {entry.category}</p>
        <h1>{entry.title}</h1>
        <p className="case-thesis">{entry.summary}</p>
        <div className="case-meta">
          <span>{entry.status}</span>
          {entry.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <section className="case-field">
          <h2>The question</h2>
          <p>{entry.body}</p>
        </section>
        <div className="research-diagram" aria-label="Conceptual workflow">
          {nodes.map((n, i) => (
            <span key={n}>
              {n}
              {i < nodes.length - 1 && <ArrowRight size={12} style={{ marginLeft: 8 }} />}
            </span>
          ))}
        </div>
        <section className="case-field">
          <h2>Inside the notebook</h2>
          <p>{entry.detail}</p>
        </section>
        {entry.slug === "forecasting" &&
          research.sections.map((s) => (
            <section className="case-field" key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
        <div className="case-links">
          <a className="button primary" href={entry.href}>
            {entry.linkLabel}
            <ArrowUpRight size={18} />
          </a>
        </div>
        <nav className="case-nav" aria-label="More research">
          {investigations
            .filter((e) => e.slug !== entry.slug)
            .slice(0, 2)
            .map((e) => (
              <Link key={e.slug} to="/research/$slug" params={{ slug: e.slug }}>
                <span>{e.category} →</span>
                <strong>{e.title}</strong>
              </Link>
            ))}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
