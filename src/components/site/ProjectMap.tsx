import { useMemo, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import { connectedTo, projectMap, ROW, type MapNode } from "@/data/map";
import { allSites, byName } from "@/data/network";
import { appsOnSite, cloudflareParts, mainSites } from "@/data/portfolio";
import type { OpenLink } from "@/lib/openLink";
import { partIcons } from "./CloudflareSystems";
import { KindIcon } from "./Kind";
import { ProjectPicture } from "./ProjectPicture";

/** Left edge and width of each column, in percent of the map. */
const COLUMNS = [
  { x: 0, w: 22.5 },
  { x: 28, w: 21 },
  { x: 55, w: 18 },
  { x: 79.5, w: 20.5 },
] as const;
const PAD = 12;
const { nodes, links, labels, rows } = projectMap;
const height = rows * ROW + PAD * 2;
const middle = (row: number) => PAD + (row + 0.5) * ROW;
const hosts = mainSites.filter((site) => appsOnSite(site.url).length > 0);
const byId = new Map(nodes.map((n) => [n.id, n]));
const hue = (value: number) => ({ "--hue": value }) as CSSProperties;

function linePath(from: MapNode, to: MapNode) {
  const [a, b] = [middle(from.row), middle(to.row)];
  const [f, t] = [COLUMNS[from.column]!, COLUMNS[to.column]!];
  // Standalone apps sit to the right of the systems, so their lines run right to left.
  if (from.column > to.column) {
    const [x1, x2] = [f.x, t.x + t.w];
    const c = (x1 + x2) / 2;
    return `M${x1} ${a}C${c} ${a} ${c} ${b} ${x2} ${b}`;
  }
  const x1 = f.x + f.w;
  // A website’s own system: stay level past the app column, then bend.
  const bend = to.column - from.column > 1 ? COLUMNS[1].x + COLUMNS[1].w : x1;
  const c = (bend + t.x) / 2;
  return `M${x1} ${a}H${bend}C${c} ${a} ${c} ${b} ${t.x} ${b}`;
}

const lenses = [
  { id: "all", label: "Everything", test: () => undefined },
  { id: "code", label: "Public code", test: (n: MapNode) => n.repo },
  { id: "study", label: "Has a case study", test: (n: MapNode) => n.study },
] as const;

export function ProjectMap({ link }: { link: OpenLink }) {
  const [lens, setLens] = useState<(typeof lenses)[number]["id"]>("all");
  const [picked, setPicked] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? picked;
  const lit = useMemo(() => {
    if (active) return connectedTo(active);
    const { id, test } = lenses.find((l) => l.id === lens)!;
    return id === "all" ? null : new Set(nodes.filter(test).map((n) => n.id));
  }, [active, lens]);
  const shown = byId.get(active ?? "");

  return (
    <section id="ecosystem" aria-labelledby="map-title" className="map-zone">
      <div className="wrap">
        <div className="map-head">
          <div>
            <h2 id="map-title">How it all connects</h2>
            <p className="map-wide">
              Each line is a real connection: an app that lives on a website’s domain, or the
              Cloudflare code that runs behind a project.
            </p>
            <p className="map-narrow">
              {hosts.length} of my websites also have apps of their own. Open one to see them.
            </p>
          </div>
          <div className="segmented" role="group" aria-label="Highlight projects">
            {lenses.map(({ id, label, test }) => (
              <button
                type="button"
                key={id}
                aria-pressed={lens === id && !picked}
                onClick={() => {
                  setLens(id);
                  setPicked(null);
                }}
              >
                {label}{" "}
                {id !== "all" && <small>{new Set(nodes.map(test).filter(Boolean)).size}</small>}
              </button>
            ))}
          </div>
        </div>

        <div className="map-desktop">
          <div
            id="map-detail"
            className="map-detail"
            aria-live="polite"
            data-empty={!shown}
            style={hue(shown?.hue ?? 0)}
          >
            {shown ? (
              <Detail node={shown} pinned={picked === shown.id} close={() => setPicked(null)} />
            ) : (
              <>
                <p className="map-hint">
                  Point at a project to follow its lines and read what it does. Select it to keep it
                  open.
                </p>
                <ul className="map-key" aria-label="Cloudflare parts">
                  {cloudflareParts.map(({ id, note }) => {
                    const Icon = partIcons[id];
                    return (
                      <li key={id}>
                        <Icon size={16} aria-hidden="true" /> <b>{id}</b>{" "}
                        {note.replace(/^[A-Z](?=[a-z])/, (letter) => letter.toLowerCase())}
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>
          <div className="map-columns" aria-hidden="true">
            {["Websites", "Apps on those websites", "Cloudflare systems", "Apps on their own"].map(
              (title, i) => (
                <span key={title} style={{ left: COLUMNS[i]!.x + "%", width: COLUMNS[i]!.w + "%" }}>
                  {title}
                </span>
              ),
            )}
          </div>
          <div
            className="map-canvas"
            style={{ height }}
            data-lit={lit ? "some" : "all"}
            onPointerLeave={() => setHovered(null)}
          >
            <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden="true">
              {links.map(({ from, to }) => {
                const source = byId.get(from)!;
                return (
                  <path
                    key={from + to}
                    d={linePath(source, byId.get(to)!)}
                    style={hue(source.hue)}
                    data-on={Boolean(active && lit?.has(from) && lit.has(to))}
                  />
                );
              })}
            </svg>
            {labels.map(({ text, column, row }) => (
              <span
                className="map-label"
                key={text}
                style={{
                  left: COLUMNS[column]!.x + "%",
                  width: COLUMNS[column]!.w + "%",
                  top: middle(row),
                }}
              >
                {text}
              </span>
            ))}
            {nodes.map((node) => (
              <button
                type="button"
                className="map-node"
                key={node.id}
                data-kind={node.kind}
                data-on={lit ? lit.has(node.id) : undefined}
                aria-pressed={picked === node.id}
                aria-controls="map-detail"
                style={{
                  ...hue(node.hue),
                  left: COLUMNS[node.column]!.x + "%",
                  width: COLUMNS[node.column]!.w + "%",
                  top: middle(node.row),
                }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(node.id)}
                onClick={() => {
                  setPicked(picked === node.id ? null : node.id);
                  setHovered(null);
                }}
              >
                {node.item && !node.parts && (
                  <ProjectPicture item={node.item} decorative sizes="80px" />
                )}
                <span>{node.name}</span>
                {node.parts && (
                  <small>
                    {node.parts.map((part) => {
                      const Icon = partIcons[part];
                      return <Icon key={part} size={14} aria-label={part} />;
                    })}
                    {node.parts.length === 1 ? node.parts[0] : `${node.parts.length} parts`}
                  </small>
                )}
              </button>
            ))}
          </div>
        </div>

        <SiteTree link={link} />
      </div>
    </section>
  );
}

function Detail({ node, pinned, close }: { node: MapNode; pinned: boolean; close: () => void }) {
  return (
    <>
      {node.item ? (
        <ProjectPicture item={node.item} decorative eager sizes="230px" />
      ) : (
        <KindIcon kind={node.kind} />
      )}
      <div>
        <p className="map-detail-name">
          {node.name} <span>{node.note}</span>
        </p>
        <p>{node.blurb}</p>
        <div className="map-detail-links">
          {node.url && (
            <a href={node.url} target="_blank" rel="noreferrer">
              Open <ArrowUpRight size={15} />
            </a>
          )}
          {node.repo && (
            <a href={node.repo} target="_blank" rel="noreferrer">
              Code <ArrowUpRight size={15} />
            </a>
          )}
          {node.study && (
            <Link to="/work/$slug" params={{ slug: node.study }}>
              Case study <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>
      {pinned && (
        <button type="button" className="icon-btn" aria-label="Clear selection" onClick={close}>
          <X size={16} />
        </button>
      )}
    </>
  );
}

/** The same connections for narrow screens, where four columns don’t fit. */
function SiteTree({ link }: { link: OpenLink }) {
  return (
    <ul className="map-tree" aria-label="Websites and the apps on their domains">
      {allSites.map((site) => {
        const apps = appsOnSite(site.url!);
        if (!apps.length) return null;
        return (
          <li key={site.id}>
            <details>
              <summary>
                <ProjectPicture item={site} decorative sizes="100px" />
                <span>
                  <b>{site.name}</b>
                  <small>
                    {apps.length} {apps.length === 1 ? "app" : "apps"}
                  </small>
                </span>
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <ul>
                {apps.map((app) => {
                  const item = byName(app.name);
                  return (
                    <li key={app.url}>
                      <a {...link(item)}>
                        <ProjectPicture item={item} decorative sizes="42vw" />
                        <b>{app.name}</b>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </details>
          </li>
        );
      })}
    </ul>
  );
}
