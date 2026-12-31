import { byName, hueOf, type NetworkItem } from "./network";
import {
  appTopics,
  appsOnSite,
  cloudflareSystems,
  mainSites,
  recentProjects,
  rootDomain,
  type App,
  type CloudflarePart,
  type MainSite,
} from "./portfolio";

export type MapNode = {
  id: string;
  kind: "websites" | "apps" | "workers";
  name: string;
  note: string;
  blurb: string;
  url?: string | undefined;
  repo?: string | undefined;
  study?: string | undefined;
  parts?: readonly CloudflarePart[];
  /** The project with its picture. This portfolio has none. */
  item?: NetworkItem | undefined;
  /** The main hue of its picture. A family of projects shares the hue of its website. */
  hue: number;
  /** Column 0–3 and the vertical middle, in rows. */
  column: number;
  row: number;
};
export type MapLink = { from: string; to: string };
export type MapLabel = { text: string; column: number; row: number };

export const ROW = 40;

const node = (
  kind: "websites" | "apps",
  record: App | MainSite,
  column: number,
  row: number,
  hue?: number,
): MapNode => {
  const item = byName(record.name);
  return {
    id: record.url,
    kind,
    name: record.name,
    note: record.discipline,
    blurb: record.blurb,
    url: record.url,
    repo: record.repo,
    study: record.caseStudy,
    item,
    hue: hue ?? hueOf(item),
    column,
    row,
  };
};

/**
 * Lays out the project map from the data: websites, the apps on their domains, the Cloudflare
 * systems behind either, and the apps that stand alone. A line only means what the data proves:
 * the same domain, or the same live address.
 */
function buildMap() {
  const nodes: MapNode[] = [];
  const links: MapLink[] = [];
  const labels: MapLabel[] = [];

  let row = 0;
  const sites = mainSites.map((site) => ({ site, apps: appsOnSite(site.url) }));
  for (const { site, apps } of [
    ...sites.filter((s) => s.apps.length > 0),
    ...sites.filter((s) => s.apps.length === 0),
  ]) {
    const rows = Math.max(apps.length, 1.15);
    const parent = node("websites", site, 0, row + (rows - 1) / 2);
    nodes.push(parent);
    apps.forEach((app, i) => {
      nodes.push(node("apps", app, 1, row + i, parent.hue));
      links.push({ from: site.url, to: app.url });
    });
    row += rows + 0.4;
  }

  const roots = new Set(mainSites.map((site) => rootDomain(site.url)));
  const alone = recentProjects.filter((app) => !roots.has(rootDomain(app.url)));
  let right = 0;
  for (const topic of appTopics) {
    const apps = alone.filter((app) => app.group === topic);
    if (apps.length === 0) continue;
    labels.push({ text: topic, column: 3, row: right - 0.1 });
    apps.forEach((app, i) => nodes.push(node("apps", app, 3, right + 0.75 + i)));
    right += apps.length + 1.1;
  }

  const height = Math.max(row, right);
  // Each system sits near the project it serves, so the lines cross as little as possible.
  const systems = cloudflareSystems
    .map((system) => {
      const served = nodes.find((n) => n.url === system.live);
      return { system, served, pull: served ? served.row : height * 0.6 };
    })
    .sort((a, b) => a.pull - b.pull);
  const step = height / systems.length;
  systems.forEach(({ system, served }, i) => {
    const id = "system:" + system.name;
    nodes.push({
      id,
      kind: "workers",
      name: system.name,
      note: system.does,
      blurb: system.detail,
      url: system.live,
      repo: system.repo,
      study: system.caseStudy,
      parts: system.parts,
      item: served?.item,
      hue: served?.hue ?? 40,
      column: 2,
      row: step * i + step / 2 - 0.5,
    });
    if (served) links.push({ from: served.id, to: id });
  });

  return { nodes, links, labels, rows: height };
}

export const projectMap = buildMap();

/** Everything on the same line as a node, in both directions, the node included. */
export function connectedTo(id: string): Set<string> {
  const found = new Set([id]);
  const walk = (at: string, here: "from" | "to", there: "from" | "to") => {
    for (const link of projectMap.links)
      if (link[here] === at) {
        found.add(link[there]);
        walk(link[there], here, there);
      }
  };
  walk(id, "from", "to");
  walk(id, "to", "from");
  return found;
}
