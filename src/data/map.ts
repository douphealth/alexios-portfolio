import {
  appTopics,
  appsOnSite,
  cloudflareSystems,
  mainSites,
  recentProjects,
  rootDomain,
  type App,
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
  parts?: readonly string[];
  /** Column 0–3 and the vertical middle, in rows. */
  column: number;
  row: number;
};
export type MapLink = { from: string; to: string };
export type MapLabel = { text: string; column: number; row: number };

export const ROW = 32;

const appNode = (app: App, column: number, row: number): MapNode => ({
  id: app.url,
  kind: "apps",
  name: app.name,
  note: app.discipline,
  blurb: app.blurb,
  url: app.url,
  repo: app.repo,
  study: app.caseStudy,
  column,
  row,
});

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
    const rows = Math.max(apps.length, 1);
    nodes.push({
      id: site.url,
      kind: "websites",
      name: site.name,
      note: site.discipline,
      blurb: site.blurb,
      url: site.url,
      repo: site.repo,
      study: site.caseStudy,
      column: 0,
      row: row + (rows - 1) / 2,
    });
    apps.forEach((app, i) => {
      nodes.push(appNode(app, 1, row + i));
      links.push({ from: site.url, to: app.url });
    });
    row += rows + 0.35;
  }

  const roots = new Set(mainSites.map((site) => rootDomain(site.url)));
  const alone = recentProjects.filter((app) => !roots.has(rootDomain(app.url)));
  let right = 0;
  for (const topic of appTopics) {
    const apps = alone.filter((app) => app.group === topic);
    if (apps.length === 0) continue;
    labels.push({ text: topic, column: 3, row: right });
    apps.forEach((app, i) => nodes.push(appNode(app, 3, right + 1 + i)));
    right += apps.length + 1.35;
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
