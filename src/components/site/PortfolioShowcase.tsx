import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { appTopics, mainSites, recentProjects, type Project } from "@/data/portfolio";

const features = ([...mainSites, ...recentProjects] as Project[]).filter(
  (project): project is Project & { cover: { src: string; alt: string }; url: string } =>
    Boolean(project.cover && project.url),
);

export function PortfolioIntro() {
  const [active, setActive] = useState(0);
  const feature = features[active]!;
  const change = (direction: number) =>
    setActive((current) => (current + direction + features.length) % features.length);

  return (
    <section className="photo-strip" aria-label="More projects in pictures">
      <div className="wrap photo-inner" role="region" aria-label="Featured projects">
        <a
          className="photo-frame"
          href={feature.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Visit ${feature.name}`}
        >
          <img
            key={feature.url}
            src={feature.cover.src}
            alt={feature.cover.alt}
            width={1280}
            height={800}
            loading="lazy"
          />
        </a>
        <div className="photo-text">
          <p className="small-label">
            Beyond AI / {active + 1} of {features.length}
          </p>
          <div aria-live="polite">
            <h2>
              <a href={feature.url} target="_blank" rel="noreferrer">
                {feature.name} <ArrowUpRight />
              </a>
            </h2>
            <p>{feature.blurb}</p>
          </div>
          <div className="folio-controls">
            <button type="button" onClick={() => change(-1)} aria-label="Previous featured project">
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={() => change(1)} aria-label="Next featured project">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const NEWEST = 6;
const topics = appTopics.map((name) => ({
  name,
  apps: recentProjects.filter((app) => app.group === name),
}));
/** What “Show all” adds below the newest cards: short rows per topic instead of more cards. */
const olderTopics = topics
  .map(({ name, apps }) => ({
    name,
    apps: apps.filter((app) => recentProjects.indexOf(app) >= NEWEST),
  }))
  .filter(({ apps }) => apps.length > 0);

export function LatestWork() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const index = useRef<HTMLDivElement>(null);
  // The “Show all” button disappears when used, so the keyboard position moves to the new rows.
  useEffect(() => {
    if (expanded) index.current?.focus({ preventScroll: true });
  }, [expanded]);
  const all = filter === "All";
  const matches = all ? recentProjects : topics.find((topic) => topic.name === filter)!.apps;
  const cards = all ? matches.slice(0, NEWEST) : matches;
  const shown = all && expanded ? matches.length : cards.length;

  return (
    <section id="latest" className="folio-latest" aria-labelledby="latest-title">
      <div className="folio-section-head">
        <div>
          <p className="folio-kicker">
            <span /> Apps and tools / Newest first
          </p>
          <h2 id="latest-title">More from the studio</h2>
        </div>
        <Link to="/projects" className="folio-text-link">
          Full project atlas <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="folio-filter" role="group" aria-label="Filter apps by topic">
        {[{ name: "All", apps: recentProjects }, ...topics].map(({ name, apps }) => (
          <button
            type="button"
            key={name}
            aria-pressed={filter === name}
            onClick={() => {
              setFilter(name);
              setExpanded(false);
            }}
          >
            {name} <small aria-hidden="true">{apps.length}</small>
          </button>
        ))}
      </div>
      <ul className="release-grid">
        {cards.map((p) => (
          <li key={p.name}>
            <div className="release-shot">
              <img
                src={p.shot.src}
                alt={p.shot.alt}
                width={800}
                height={450}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="folio-discipline">{p.discipline}</p>
            <h3>
              <a href={p.url} target="_blank" rel="noreferrer">
                {p.name} <ArrowUpRight size={20} />
              </a>
            </h3>
            <p className="release-description">{p.blurb}</p>
            <div className="release-links">
              <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit ${p.name}`}>
                Visit website <ArrowUpRight size={13} />
              </a>
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${p.name} source on GitHub`}
                >
                  Source
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
      {all && expanded && (
        <div className="app-index" ref={index} tabIndex={-1} role="group" aria-label="Older apps">
          {olderTopics.map(({ name, apps }) => (
            <section key={name} aria-label={name}>
              <h3 className="folio-discipline">{name}</h3>
              <ul>
                {apps.map((p) => (
                  <li key={p.name}>
                    <a href={p.url} target="_blank" rel="noreferrer">
                      <span>{p.name}</span>
                      <ArrowUpRight size={17} />
                      <p>{p.blurb}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
      <div className="folio-results">
        <span aria-live="polite">
          {shown} of {matches.length} apps
        </span>
        {shown < matches.length && (
          <button type="button" className="folio-text-link" onClick={() => setExpanded(true)}>
            Show all {matches.length} <ArrowDown size={15} />
          </button>
        )}
      </div>
    </section>
  );
}
