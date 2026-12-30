import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { mainSites, projects } from "@/data/portfolio";
import { everything, homeOf, programs, type Kind } from "@/data/network";
import { pagesProjects, repos } from "@/data/inventory";
import { signs } from "@/components/site/NetworkMap";

export const Route = createFileRoute("/projects")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://alexios-portfolio.pages.dev/projects" }],
    meta: [
      { title: "All Projects: Websites, Apps, Programs & Source Code | Alexios Papaioannou" },
      {
        name: "description",
        content:
          "Every website, app and program by Alexios Papaioannou, with a picture, what it does and what it gives. Public source code and older versions are listed below.",
      },
      { property: "og:title", content: "All projects | Alexios Papaioannou" },
      {
        property: "og:description",
        content: "Websites, apps and programs, with a picture and a plain description of each.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://alexios-portfolio.pages.dev/share.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AllProjects,
});

const kinds: { label: string; kind: Kind | null }[] = [
  { label: "Everything", kind: null },
  { label: "Websites", kind: "Website" },
  { label: "Apps", kind: "App" },
  { label: "Programs", kind: "Program" },
];

/** Repositories of something on this page. The rest are older versions and experiments. */
const inUse = new Set([...projects, ...mainSites].flatMap((p) => p.repo ?? []));
const current = repos.filter((r) => inUse.has(r.url));
const older = repos.filter((r) => !inUse.has(r.url));

function AllProjects() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<Kind | null>(null);
  const list = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return everything.filter((item) => {
      const text = [item.name, item.kind, item.subject, item.who, item.does, item.gives, item.url]
        .join(" ")
        .toLowerCase();
      return (!kind || item.kind === kind) && words.every((word) => text.includes(word));
    });
  }, [query, kind]);

  return (
    <section className="atlas wrap all-projects">
      <header className="map-head">
        <h1>All projects</h1>
        <p>
          Each one with a picture, what it does and what it gives. To see how they belong together,{" "}
          <Link to="/" hash="map" className="inline-link">
            open the map
          </Link>
          .
        </p>
      </header>
      <div className="all-tools">
        <label className="all-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search all projects</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or need, for example solar"
          />
        </label>
        <div className="logic-tabs" role="group" aria-label="Show">
          {kinds.map((k) => (
            <button
              type="button"
              key={k.label}
              aria-pressed={kind === k.kind}
              onClick={() => setKind(k.kind)}
            >
              {k.label}
            </button>
          ))}
        </div>
      </div>
      <p className="all-count" role="status">
        {list.length} {list.length === 1 ? "project" : "projects"}
      </p>
      {list.length === 0 && (
        <p className="all-empty">
          Nothing matches that.{" "}
          <button
            type="button"
            className="inline-link"
            onClick={() => {
              setQuery("");
              setKind(null);
            }}
          >
            Show everything
          </button>
        </p>
      )}
      <ul className="all-grid">
        {list.map((item) => {
          const program = programs.find((p) => p.id === item.id);
          const Sign = program && signs[program.sign];
          const home = homeOf(item);
          const link = item.url ?? item.repo;
          return (
            <li key={item.id}>
              {item.shot ? (
                <img
                  src={item.shot.src}
                  alt={item.shot.alt}
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="map-shot-sign" aria-hidden="true">
                  {Sign && <Sign size={52} strokeWidth={1.3} />}
                </div>
              )}
              <div>
                <p className="map-kind">{item.subject}</p>
                <h2>
                  {link ? (
                    <a href={link} target="_blank" rel="noreferrer">
                      {item.name} <ArrowUpRight size={19} />
                    </a>
                  ) : (
                    item.name
                  )}
                </h2>
                <p>{item.does}</p>
                <p className="all-gives">{item.gives}</p>
                {(home || item.caseStudy) && (
                  <p className="all-more">
                    {home && <span>Made for {home.name}</span>}
                    {item.caseStudy && (
                      <Link to="/work/$slug" params={{ slug: item.caseStudy }}>
                        How I built it <ArrowRight size={15} />
                      </Link>
                    )}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <section className="all-code" aria-labelledby="code-title">
        <h2 id="code-title">Public source code</h2>
        <ul>
          {current.map((r) => (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noreferrer">
                {r.name} <ArrowUpRight size={16} />
              </a>
            </li>
          ))}
        </ul>
        <details>
          <summary>Older versions and experiments ({older.length + pagesProjects.length})</summary>
          <p>Kept for the record. The work above replaced most of them.</p>
          <ul>
            {[...older, ...pagesProjects].map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.name} <ArrowUpRight size={16} />
                </a>
              </li>
            ))}
          </ul>
        </details>
      </section>
    </section>
  );
}
