import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, FileText, LayoutGrid, Search, X } from "lucide-react";
import {
  appsOnSite,
  caseStudies,
  cloudflareSystems,
  hostOf,
  mainSites,
  recentProjects,
} from "@/data/portfolio";
import {
  classifyPagesProject,
  classifyRepo,
  getRepoSlug,
  pagesClusters,
  pagesProjects,
  repoClusters,
  repos,
} from "@/data/inventory";
import { kinds, type KindId } from "@/data/kinds";
import { KindIcon } from "@/components/site/Kind";

export type Track = KindId | "studies";
const tracks: readonly string[] = [...kinds.map((k) => k.id), "studies"];

export const Route = createFileRoute("/projects")({
  // An unknown value must come back as undefined: a key left out keeps its raw value from the URL.
  validateSearch: (
    search: Record<string, unknown>,
  ): { track?: Track | undefined; group?: string | undefined } => {
    const track = tracks.find((t) => t === search["track"]) as Track | undefined;
    const group = search["group"];
    const known = track && entries[track].some((e) => e.group && e.group === group);
    return { track, group: known ? String(group) : undefined };
  },
  head: () => ({
    links: [{ rel: "canonical", href: "https://alexios-portfolio.pages.dev/projects" }],
    meta: [
      { title: "All projects: websites, apps, Cloudflare and code | Alexios Papaioannou" },
      {
        name: "description",
        content:
          "Search every public project by Alexios Papaioannou: websites, web apps, Cloudflare systems, Pages builds and GitHub repositories, each in its own group.",
      },
      { property: "og:title", content: "All projects | Alexios Papaioannou" },
      {
        property: "og:description",
        content: "Websites, web apps, Cloudflare systems, Pages builds and GitHub repositories.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AllProjects,
});

type Entry = {
  name: string;
  url?: string;
  repo?: string | undefined;
  study?: string | undefined;
  group: string;
  /** The small line under the name. */
  where: string;
  blurb?: string;
  image?: { src: string; alt: string };
};

const byName = (a: Entry, b: Entry) => a.name.localeCompare(b.name);

const entries: Record<Track, Entry[]> = {
  websites: mainSites.map((s) => {
    const apps = appsOnSite(s.url).length;
    return {
      name: s.name,
      url: s.url,
      repo: s.repo,
      study: s.caseStudy,
      group: s.topic,
      where: hostOf(s.url) + (apps ? `, with ${apps} ${apps === 1 ? "app" : "apps"}` : ""),
      blurb: s.blurb,
      image: { src: s.illustration?.medium ?? s.image, alt: s.alt },
    };
  }),
  apps: recentProjects.map((a) => ({
    name: a.name,
    url: a.url,
    repo: a.repo,
    study: a.caseStudy,
    group: a.group,
    where: hostOf(a.url),
    blurb: a.blurb,
    image: a.shot,
  })),
  workers: cloudflareSystems.map((s) => ({
    name: s.name,
    url: s.live ?? s.repo,
    repo: s.live ? s.repo : undefined,
    study: s.caseStudy,
    group: "",
    where: s.parts.join(", "),
    blurb: s.does + ". " + s.detail,
  })),
  pages: pagesProjects
    .map((p) => ({
      name: p.name,
      url: p.url,
      group: classifyPagesProject(p) as string,
      where: hostOf(p.url),
    }))
    .sort(byName),
  github: repos
    .map((r) => ({
      name: r.name,
      url: r.url,
      group: classifyRepo(r) as string,
      where: getRepoSlug(r.url),
    }))
    .sort(byName),
  studies: caseStudies.map((c) => ({
    name: c.name,
    study: c.slug,
    repo: c.repo,
    group: "",
    where: c.kicker,
    blurb: c.tagline,
  })),
};

const sections: { id: Track; label: string; blurb: string }[] = [
  ...kinds.map(({ id, label, blurb }) => ({ id, label, blurb })),
  {
    id: "studies",
    label: "Case studies",
    blurb: "Longer write-ups of five projects that are also listed above.",
  },
];

const order: readonly string[] = [...repoClusters, ...pagesClusters];
/** The groups inside a kind, in the order the home page uses. */
const groupsOf = (track: Track) =>
  [...new Set(entries[track].map((e) => e.group))]
    .filter(Boolean)
    .sort((a, b) => order.indexOf(a) - order.indexOf(b));

/** How many entries of each kind the overview shows before “See all”. */
const PREVIEW: Record<Track, number> = {
  websites: 3,
  apps: 6,
  workers: 7,
  pages: 9,
  github: 12,
  studies: 5,
};

export function AllProjects() {
  const { track, group } = Route.useSearch();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const words = useMemo(() => query.trim().toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const show = (next?: Track, nextGroup?: string) =>
    navigate({
      to: "/projects",
      search: next ? (nextGroup ? { track: next, group: nextGroup } : { track: next }) : {},
      replace: true,
      resetScroll: false,
    });

  const overview = !track && words.length === 0;
  const results = sections
    .filter((s) => !track || s.id === track)
    .map((s) => ({
      ...s,
      found: entries[s.id].filter((e) => {
        if (group && e.group !== group) return false;
        const text = `${e.name} ${e.where} ${e.group} ${e.blurb ?? ""}`.toLowerCase();
        return words.every((w) => text.includes(w));
      }),
    }));
  const total = results.reduce((n, s) => n + s.found.length, 0);
  const groups = track ? groupsOf(track) : [];

  return (
    <div className="wrap all-projects">
      <h1>All projects</h1>
      <p className="all-lead">
        Every public project, sorted by what it is. One project can appear under more than one kind,
        for example as an app and as its repository. Every link opened on 31 December 2026.
      </p>

      <div className="all-bar">
        <label className="all-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search all projects</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, topic or address"
          />
        </label>
        <div className="all-tabs" role="group" aria-label="Kind of project">
          <button type="button" aria-pressed={!track} onClick={() => show()}>
            <LayoutGrid size={16} aria-hidden="true" /> Overview
          </button>
          {sections.map((s) => (
            <button
              type="button"
              key={s.id}
              data-kind={s.id}
              aria-pressed={track === s.id}
              onClick={() => show(s.id)}
            >
              <SectionIcon id={s.id} size={15} />
              {s.label} <small>{entries[s.id].length}</small>
            </button>
          ))}
        </div>
      </div>

      {track && groups.length > 1 && (
        <div className="folio-filter" role="group" aria-label="Group">
          <button type="button" aria-pressed={!group} onClick={() => show(track)}>
            All
          </button>
          {groups.map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={group === name}
              onClick={() => show(track, name)}
            >
              {name} <small>{entries[track].filter((e) => e.group === name).length}</small>
            </button>
          ))}
        </div>
      )}

      <p className="sr-only" role="status">
        {total} {total === 1 ? "result" : "results"}
      </p>

      {total === 0 ? (
        <div className="all-empty">
          <p>
            Nothing matches “{query}”{track ? " in this kind" : ""}.
          </p>
          <button
            type="button"
            className="btn quiet"
            onClick={() => {
              setQuery("");
              show();
            }}
          >
            Clear the search <X size={16} />
          </button>
        </div>
      ) : (
        results
          .filter((s) => s.found.length > 0)
          .map((s) => {
            const list = overview ? s.found.slice(0, PREVIEW[s.id]) : s.found;
            return (
              <section key={s.id} aria-labelledby={"kind-" + s.id} className="all-section">
                <header>
                  <SectionIcon id={s.id} size={20} />
                  <h2 id={"kind-" + s.id}>
                    {s.label} <span className="kind-count">{s.found.length}</span>
                  </h2>
                  <p>{s.blurb}</p>
                </header>
                {list[0]?.image ? (
                  <ul className="all-cards">
                    {list.map((e) => (
                      <Card key={e.url} entry={e} />
                    ))}
                  </ul>
                ) : (
                  <ul className="all-rows" data-rich={Boolean(list[0]?.blurb)}>
                    {list.map((e) => (
                      <Row key={e.url ?? e.study} entry={e} />
                    ))}
                  </ul>
                )}
                {list.length < s.found.length && (
                  <button type="button" className="btn quiet" onClick={() => show(s.id)}>
                    See all {s.found.length} <ArrowRight size={16} />
                  </button>
                )}
              </section>
            );
          })
      )}
    </div>
  );
}

function SectionIcon({ id, size }: { id: Track; size: number }) {
  if (id !== "studies") return <KindIcon kind={id} size={size} />;
  return (
    <span className="kind-icon" data-kind="studies" aria-hidden="true">
      <FileText size={size} />
    </span>
  );
}

function ExtraLinks({ entry }: { entry: Entry }) {
  if (!entry.repo && !(entry.study && entry.url)) return null;
  return (
    <div className="all-links">
      {entry.repo && (
        <a
          href={entry.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Code of ${entry.name} on GitHub`}
        >
          Code <ArrowUpRight size={14} />
        </a>
      )}
      {entry.study && entry.url && (
        <Link to="/work/$slug" params={{ slug: entry.study }}>
          Case study <ArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}

function Name({ entry }: { entry: Entry }) {
  return entry.url ? (
    <a href={entry.url} target="_blank" rel="noreferrer">
      {entry.name} <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  ) : (
    <Link to="/work/$slug" params={{ slug: entry.study! }}>
      {entry.name} <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}

function Card({ entry }: { entry: Entry }) {
  return (
    <li>
      <img
        src={entry.image!.src}
        alt={entry.image!.alt}
        width={800}
        height={450}
        loading="lazy"
        decoding="async"
      />
      <h3>
        <Name entry={entry} />
      </h3>
      <small>{entry.where}</small>
      <p>{entry.blurb}</p>
      <ExtraLinks entry={entry} />
    </li>
  );
}

function Row({ entry }: { entry: Entry }) {
  return (
    <li>
      <h3>
        <Name entry={entry} />
      </h3>
      <small>{entry.where}</small>
      {entry.blurb && <p>{entry.blurb}</p>}
      <ExtraLinks entry={entry} />
    </li>
  );
}
