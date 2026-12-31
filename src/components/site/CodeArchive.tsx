import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  classifyPagesProject,
  classifyRepo,
  familyOf,
  getRepoSlug,
  pagesClusters,
  pagesProjects,
  repoClusters,
  repos,
} from "@/data/inventory";
import { hostOf } from "@/data/portfolio";
import { kindOf } from "@/data/kinds";
import { KindIcon } from "./Kind";

type Item = { name: string; url: string; where: string; later: boolean };
type Group = { name: string; items: Item[] };

/** Groups the records and marks every version of a tool after the first one. */
function group<T extends { name: string; url: string }>(
  records: T[],
  clusters: readonly string[],
  clusterOf: (record: T) => string,
  where: (record: T) => string,
): Group[] {
  return clusters.map((name) => {
    const seen = new Set<string>();
    const items = records
      .filter((r) => clusterOf(r) === name)
      .map((r) => ({ name: r.name, url: r.url, where: where(r), family: familyOf(r.url) }))
      .sort((a, b) => a.family.localeCompare(b.family) || a.url.length - b.url.length)
      .map(({ family, ...item }) => {
        const later = seen.has(family);
        seen.add(family);
        return { ...item, later };
      });
    return { name, items };
  });
}

const panels = [
  {
    kind: "pages" as const,
    groups: group(pagesProjects, pagesClusters, classifyPagesProject, (r) => hostOf(r.url)),
    names: new Set(pagesProjects.map((r) => familyOf(r.url))).size,
  },
  {
    kind: "github" as const,
    groups: group(repos, repoClusters, classifyRepo, (r) => getRepoSlug(r.url)),
    names: new Set(repos.map((r) => familyOf(r.url))).size,
  },
];

export function CodeArchive() {
  return (
    <section id="code" aria-label="Pages builds and repositories" className="wrap kind-section">
      <div className="archive">
        {panels.map((panel) => (
          <Panel key={panel.kind} {...panel} />
        ))}
      </div>
      <p className="archive-key">
        <span>
          <i /> First version
        </span>
        <span>
          <i data-later="true" /> Later version of the same tool
        </span>
        <span>Many of these also appear above as a website or an app.</span>
      </p>
    </section>
  );
}

function Panel({ kind, groups, names }: (typeof panels)[number]) {
  const { label, count, blurb } = kindOf(kind);
  const [item, setItem] = useState<Item | null>(null);
  return (
    <article className="archive-panel" data-kind={kind} onPointerLeave={() => setItem(null)}>
      <header>
        <KindIcon kind={kind} size={22} />
        <h2>
          {label} <span className="kind-count">{count}</span>
        </h2>
        <p>
          {blurb} That is {names} projects if every version counts once.
        </p>
      </header>
      {/* The squares are a shortcut for a mouse. The link below each group lists the same records. */}
      <p className="archive-now" aria-hidden="true">
        {item ? (
          <>
            <b>{item.name}</b> {item.where}
          </>
        ) : (
          `One square is one ${kind === "pages" ? "build" : "repository"}. Point at a square to see its name.`
        )}
      </p>
      {groups.map((g) => (
        <div className="archive-group" key={g.name}>
          <h3>
            {g.name} <span>{g.items.length}</span>
          </h3>
          <div className="squares" aria-hidden="true">
            {g.items.map((i) => (
              <a
                key={i.url}
                href={i.url}
                target="_blank"
                rel="noreferrer"
                tabIndex={-1}
                data-later={i.later}
                onPointerEnter={() => setItem(i)}
              />
            ))}
          </div>
          <Link to="/projects" search={{ track: kind, group: g.name }} className="archive-link">
            See the list <span className="sr-only">of {g.name}</span> <ArrowRight size={14} />
          </Link>
        </div>
      ))}
    </article>
  );
}
