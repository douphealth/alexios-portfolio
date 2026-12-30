import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Handshake,
  Link2,
  Radar,
  SlidersHorizontal,
} from "lucide-react";
import {
  allApps,
  allSites,
  byName,
  everything,
  families,
  groups,
  homeOf,
  programs,
  thumb,
  toolSites,
  type NetworkItem,
  type Program,
} from "@/data/network";

export const signs = {
  find: Radar,
  read: BookOpenCheck,
  link: Link2,
  offer: Handshake,
  control: SlidersHorizontal,
} as const;

/** The map listens for this event, so other parts of the page can point at one project. */
export const SHOW_EVENT = "network:show";
export const showOnMap = (name: string) => {
  window.dispatchEvent(new CustomEvent(SHOW_EVENT, { detail: name }));
};

const looksAfter = (program: Program) => (program.sites ? families.map((f) => f.site) : []);
const programOf = (item: NetworkItem) => programs.find((p) => p.id === item.id);

/** Everything that belongs with the chosen item, so the rest can step back. */
function related(item: NetworkItem): Set<string> {
  const ids = new Set([item.id]);
  const program = programOf(item);
  if (program) {
    for (const site of looksAfter(program)) ids.add(site.id);
    return ids;
  }
  const family = families.find((f) => f.site === item || f.apps.includes(item));
  if (family) {
    ids.add(family.site.id);
    if (family.site === item) for (const app of family.apps) ids.add(app.id);
    for (const p of programs) if (p.sites) ids.add(p.id);
  }
  return ids;
}

export function NetworkMap() {
  const [active, setActive] = useState<NetworkItem>(families[0]!.site);
  const detail = useRef<HTMLElement>(null);
  const moved = useRef(false);
  const near = related(active);

  const choose = (item: NetworkItem) => {
    moved.current = true;
    setActive(item);
  };

  useEffect(() => {
    const show = (event: Event) => {
      const item = everything.find((x) => x.name === (event as CustomEvent<string>).detail);
      if (!item) return;
      setActive(item);
      document.getElementById("map")?.scrollIntoView({ block: "start" });
    };
    window.addEventListener(SHOW_EVENT, show);
    return () => window.removeEventListener(SHOW_EVENT, show);
  }, []);

  // On a phone the description opens under the row that was touched. Bring it into view.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    if (window.innerWidth <= 980) {
      const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      detail.current?.scrollIntoView?.({ block: "nearest", behavior: calm ? "auto" : "smooth" });
    }
  }, [active]);

  const pick = (item: NetworkItem) => ({
    type: "button" as const,
    "aria-pressed": active === item,
    "aria-controls": "map-detail",
    "data-near": near.has(item.id),
    onClick: () => choose(item),
  });

  const appList = (apps: NetworkItem[]) => (
    <ul className="map-apps">
      {apps.map((app) => (
        <li key={app.id}>
          <button className="map-app" {...pick(app)}>
            <img src={thumb(app)} alt="" width={86} height={49} loading="lazy" decoding="async" />
            <span>{app.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );

  const rows: { key: string; items: NetworkItem[]; row: React.ReactNode }[] = [
    ...families.map((family) => ({
      key: family.site.id,
      items: [family.site, ...family.apps],
      row: (
        <div className="map-row" data-near={near.has(family.site.id)}>
          <SiteButton item={family.site} apps={family.apps.length} props={pick(family.site)} />
          {appList(family.apps)}
        </div>
      ),
    })),
    {
      key: "programs",
      items: programs,
      row: (
        <div className="map-programs">
          <h3>Five programs behind the sites</h3>
          <p>Four work for the eight websites above. One finds businesses that need a new one.</p>
          <ul>
            {programs.map((p) => {
              const Sign = signs[p.sign];
              return (
                <li key={p.id}>
                  <button className="map-program" {...pick(p)}>
                    <Sign size={20} aria-hidden="true" />
                    <span>
                      <b>{p.name}</b>
                      {p.subject}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ),
    },
    {
      key: "tools",
      items: toolSites,
      row: (
        <div className="map-row map-row-plain">
          <div className="map-group">
            <h3>Sites that are the tool</h3>
            <p>No articles needed first</p>
          </div>
          {appList(toolSites)}
        </div>
      ),
    },
    ...groups.map((group) => ({
      key: group.title,
      items: group.apps,
      row: (
        <div className="map-row map-row-plain">
          <div className="map-group">
            <h3>{group.title}</h3>
            <p>{group.note}</p>
          </div>
          {appList(group.apps)}
        </div>
      ),
    })),
  ];

  return (
    <section id="map" aria-labelledby="map-title" className="wrap map-zone section-pad">
      <header className="map-head">
        <h2 id="map-title">Everything I run, on one map</h2>
        <p>
          {allSites.length} websites, {allApps.length} apps and {programs.length} programs. Choose
          any of them to see who it is for, what it does and what a person leaves with.
        </p>
      </header>
      <div className="map-grid">
        {rows.map(({ key, items, row }) => (
          <Fragment key={key}>
            {row}
            {items.includes(active) && (
              <article
                id="map-detail"
                ref={detail}
                className="map-detail"
                style={{ gridRowEnd: `span ${rows.length}` }}
                aria-label={`About ${active.name}`}
              >
                <Detail item={active} choose={choose} />
              </article>
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}

function SiteButton({
  item,
  apps,
  props,
}: {
  item: NetworkItem;
  apps: number;
  props: React.ComponentProps<"button"> & Record<`data-${string}`, unknown>;
}) {
  return (
    <button className="map-site" {...props}>
      <img src={thumb(item)} alt="" width={160} height={90} loading="lazy" decoding="async" />
      <span>
        <b>{item.name}</b>
        {item.subject}
        {/* On a phone the apps stay folded until their website is chosen. */}
        <i>{apps === 1 ? "1 app" : `${apps} apps`}</i>
      </span>
    </button>
  );
}

function Detail({ item, choose }: { item: NetworkItem; choose: (item: NetworkItem) => void }) {
  const program = programOf(item);
  const family = families.find((f) => f.site === item);
  const home = homeOf(item);
  const Sign = program && signs[program.sign];
  const facts: [string, string][] = program
    ? [
        ["Watches", program.watches],
        ["Does", program.decides],
        ["Safeguard", program.stops],
      ]
    : [
        ["For", item.who],
        ["Does", item.does],
        ["Gives", item.gives],
      ];
  const links: [string, NetworkItem[]][] = [];
  if (home) links.push(["Made for", [home]]);
  if (family) links.push(["Looked after by", programs.filter((p) => p.sites)]);
  if (program?.sites) links.push(["Looks after", looksAfter(program)]);

  return (
    <div className="map-card" key={item.id}>
      {item.shot ? (
        <img
          className="map-shot"
          src={item.shot.src}
          alt={item.shot.alt}
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="map-shot map-shot-sign" aria-hidden="true">
          {Sign && <Sign size={64} strokeWidth={1.25} />}
        </div>
      )}
      <div className="map-copy">
        <p className="map-kind">
          {item.kind}, {item.subject.charAt(0).toLowerCase() + item.subject.slice(1)}
        </p>
        <h3>{item.name}</h3>
        {(item.url || item.repo || item.caseStudy) && (
          <div className="map-actions">
            {item.url && (
              <a className="btn hot" href={item.url} target="_blank" rel="noreferrer">
                Open {item.name} <ArrowUpRight size={17} />
              </a>
            )}
            {item.caseStudy && (
              <Link to="/work/$slug" params={{ slug: item.caseStudy }} className="text-link">
                How I built it <ArrowRight size={16} />
              </Link>
            )}
            {item.repo && (
              <a className="text-link" href={item.repo} target="_blank" rel="noreferrer">
                Source code <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        )}
        <dl>
          {facts.map(([label, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
          <div className="map-built">
            <dt>Built with</dt>
            <dd>{item.built}</dd>
          </div>
        </dl>
        {links.map(([label, items]) => (
          <div className="map-links" key={label}>
            <span>{label}</span>
            {items.map((x) => (
              <button type="button" key={x.id} onClick={() => choose(x)}>
                {x.name}
              </button>
            ))}
          </div>
        ))}
        {program && !item.repo && (
          <p className="map-private">I use this one privately, so there is no public page.</p>
        )}
      </div>
    </div>
  );
}

/** A small link that chooses a project on the map. */
export function MapLink({ name }: { name: string }) {
  return (
    <button type="button" className="map-ref" onClick={() => showOnMap(byName(name).name)}>
      {name}
    </button>
  );
}
