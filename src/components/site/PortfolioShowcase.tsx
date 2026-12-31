import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { appTopics, homeOf, hostOf, recentProjects } from "@/data/portfolio";
import { KindHead } from "./Kind";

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
    <section id="latest" className="wrap kind-section" aria-labelledby="latest-title">
      <KindHead kind="apps" id="latest-title">
        <Link to="/projects" search={{ track: "apps" }} className="text-link">
          Open as a list <ArrowUpRight size={16} />
        </Link>
      </KindHead>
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
            <p className="release-kind">{p.discipline}</p>
            <h3>
              <a href={p.url} target="_blank" rel="noreferrer">
                {p.name} <ArrowUpRight size={20} />
              </a>
            </h3>
            <p className="release-description">{p.blurb}</p>
            <div className="release-links">
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${p.name} at ${hostOf(p.url)}`}
              >
                <span title={homeOf(p.url)}>{hostOf(p.url)}</span> <ArrowUpRight size={13} />
              </a>
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Code of ${p.name} on GitHub`}
                >
                  Code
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
              <h3>{name}</h3>
              <ul>
                {apps.map((p) => (
                  <li key={p.name}>
                    <a href={p.url} target="_blank" rel="noreferrer">
                      <img
                        src={p.shot.src}
                        alt=""
                        width={112}
                        height={63}
                        loading="lazy"
                        decoding="async"
                      />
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
          <button type="button" className="btn quiet" onClick={() => setExpanded(true)}>
            Show all {matches.length} <ArrowDown size={16} />
          </button>
        )}
      </div>
    </section>
  );
}
