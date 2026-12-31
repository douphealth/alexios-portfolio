import { builds, repos } from "./inventory";
import { appsOnSite, cloudflareSystems, mainSites, recentProjects } from "./portfolio";

const hosts = mainSites.filter((site) => appsOnSite(site.url).length > 0).length;
const forks = repos.filter((repo) => repo.kind === "fork").length;

export type KindId = "websites" | "apps" | "workers" | "github" | "pages";

/**
 * The five kinds of project. This is the only place that sets their order, name and count;
 * the first screen, the map, the sections, the menu and the project list all read it.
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
    blurb: `I write, design and run all of them. ${hosts} also have apps of their own.`,
  },
  {
    id: "apps",
    label: "Apps and tools",
    one: "App",
    count: recentProjects.length,
    hash: "latest",
    short: "Open and use them now",
    blurb: "Each one answers a single question. All of them are live.",
  },
  {
    id: "workers",
    label: "Cloudflare systems",
    one: "Cloudflare system",
    count: cloudflareSystems.length,
    hash: "infrastructure",
    short: "Workers and functions",
    blurb:
      "Projects that run their own code on Cloudflare, and the parts each one is made of. You can check every part in the public code.",
  },
  {
    id: "github",
    label: "Repositories",
    one: "Repository",
    count: repos.length,
    hash: "code",
    short: "Public code on GitHub",
    blurb: `A year of public code. One block is one repository, standing on the month it began. ${forks} of them are forks.`,
  },
  {
    id: "pages",
    label: "Pages builds",
    one: "Pages build",
    count: builds.length,
    hash: "builds",
    short: "On pages.dev addresses",
    blurb: "Everything that opens on a pages.dev address, earlier versions included.",
  },
];

export const kindOf = (id: KindId) => kinds.find((k) => k.id === id)!;
