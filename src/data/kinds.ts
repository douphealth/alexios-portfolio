import { appsOnSite, cloudflareSystems, mainSites, recentProjects } from "./portfolio";
import { pagesProjects, repos } from "./inventory";

const hosts = mainSites.filter((site) => appsOnSite(site.url).length > 0).length;

export type KindId = "websites" | "apps" | "workers" | "pages" | "github";

/**
 * The five kinds of project. This is the only place that sets their order, name and count;
 * the hero, the map, the sections, the menu and the project list all read it.
 */
export const kinds: {
  id: KindId;
  label: string;
  one: string;
  count: number;
  hash: string;
  short: string;
  blurb: string;
}[] = [
  {
    id: "websites",
    label: "Websites",
    one: "Website",
    count: mainSites.length,
    hash: "websites",
    short: "On their own domains",
    blurb: `Sites I publish on their own domains. ${hosts} of them also host apps.`,
  },
  {
    id: "apps",
    label: "Apps and tools",
    one: "App",
    count: recentProjects.length,
    hash: "latest",
    short: "Open and use them now",
    blurb: "Small web apps that each help with one job. All of them are live.",
  },
  {
    id: "workers",
    label: "Cloudflare systems",
    one: "Cloudflare system",
    count: cloudflareSystems.length,
    hash: "infrastructure",
    short: "Workers and functions",
    blurb:
      "Projects that run their own code on Cloudflare, and which parts each one uses. Each entry comes from the project’s public code.",
  },
  {
    id: "pages",
    label: "Pages builds",
    one: "Pages build",
    count: pagesProjects.length,
    hash: "code",
    short: "On pages.dev addresses",
    blurb: "Builds on Cloudflare Pages, including previews and earlier versions.",
  },
  {
    id: "github",
    label: "Repositories",
    one: "Repository",
    count: repos.length,
    hash: "code",
    short: "Public code on GitHub",
    blurb: "Public code on GitHub, across two accounts.",
  },
];

export const kindOf = (id: KindId) => kinds.find((k) => k.id === id)!;
