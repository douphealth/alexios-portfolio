/**
 * The logic of the project explorer: what is in each category, how search and filters combine,
 * and how the choice is written in the address so that it can be shared.
 */
import { ownRepos, repoKinds, repos, type Repo } from "@/data/inventory";
import {
  allApps,
  allSites,
  byId,
  newestApps,
  programs,
  type NetworkItem,
  type Program,
} from "@/data/network";
import { appTopics, siteTopics } from "@/data/portfolio";

export type Type = "website" | "app" | "program" | "code";
export type Sort = "az" | "language";
export type Explore = {
  type?: Type | undefined;
  topic?: string | undefined;
  q?: string | undefined;
  sort?: Sort | undefined;
  /** Id of the project whose details are open. */
  open?: string | undefined;
};

export const categories: { type: Type; label: string; one: string; count: number }[] = [
  { type: "website", label: "Websites", one: "website", count: allSites.length },
  { type: "app", label: "Apps", one: "app", count: allApps.length },
  { type: "program", label: "Programs", one: "program", count: programs.length },
  { type: "code", label: "Repositories", one: "repository", count: ownRepos.length },
];
export const category = (type: Type) => categories.find((c) => c.type === type)!;

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "");

/** The filters of a category. The value goes in the address, the label on the button. */
export function topicsOf(
  type: Type | undefined,
): { value: string; label: string; count: number }[] {
  if (type === "code")
    return repoKinds.map(({ kind, label }) => ({
      value: kind,
      label,
      count: repos.filter((r) => r.kind === kind).length,
    }));
  const [topics, items] =
    type === "app" ? [appTopics, allApps] : type === "website" ? [siteTopics, allSites] : [[], []];
  return topics.map((label) => ({
    value: slug(label),
    label,
    count: items.filter((item) => item.topic === label).length,
  }));
}

/**
 * Keeps only what the explorer understands, so a mistyped address still opens. Every key is
 * returned, because the router lays the result over the words in the address.
 */
export function readExplore(raw: Record<string, unknown>): Explore {
  const type = categories.find((c) => c.type === raw["type"])?.type;
  const topic = topicsOf(type).find((t) => t.value === raw["topic"])?.value;
  const q = typeof raw["q"] === "string" || typeof raw["q"] === "number" ? String(raw["q"]) : "";
  const sort = sortsOf(type).find((s) => s.value && s.value === raw["sort"])?.value;
  const open = byId(typeof raw["open"] === "string" ? raw["open"] : undefined)?.id;
  return { type, topic, q: q.trim() ? q.slice(0, 80) : undefined, sort, open };
}

export function sortsOf(type: Type | undefined): { value: Sort | undefined; label: string }[] {
  const az = { value: "az", label: "A to Z" } as const;
  if (type === "code")
    return [
      { value: undefined, label: "Last updated" },
      az,
      { value: "language", label: "By language" },
    ];
  if (type === "app") return [{ value: undefined, label: "Newest first" }, az];
  if (type === "website") return [{ value: undefined, label: "Featured first" }, az];
  return [];
}

export const hrefOf = (state: Explore) => {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(state)) if (value) query.set(key, value);
  const text = query.toString();
  return "/projects" + (text ? "?" + text : "");
};

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/’/g, "'")
    .toLowerCase();

const itemText = new Map(
  [...allSites, ...allApps, ...programs].map((item) => [
    item,
    plain(
      [
        item.name,
        item.kind,
        item.topic,
        item.subject,
        item.who,
        item.does,
        item.gives,
        item.built,
        (item as Partial<Program>).watches,
        item.url,
      ].join(" "),
    ),
  ]),
);
const repoText = new Map(
  repos.map((r) => [
    r,
    plain([r.name, r.item, r.purpose, r.language, "repository code"].join(" ")),
  ]),
);

function search<T extends { name: string }>(list: T[], text: Map<T, string>, q: string): T[] {
  const words = plain(q).split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  const hits = list.filter((x) => words.every((word) => text.get(x)!.includes(word)));
  const named = (x: T) => words.some((word) => plain(x.name).includes(word));
  return [...hits.filter(named), ...hits.filter((x) => !named(x))];
}

const byAlphabet = (a: { name: string }, b: { name: string }) =>
  a.name.localeCompare(b.name, "en", { sensitivity: "base" });

export type Found = {
  websites: NetworkItem[];
  apps: NetworkItem[];
  programs: Program[];
  code: Repo[];
};

/** Everything that matches the chosen category, topic and words, in the chosen order. */
export function find({ type, topic, q = "", sort }: Explore): Found {
  const label = topicsOf(type).find((t) => t.value === topic)?.label;
  const pick = <T extends NetworkItem>(of: Type, list: T[]) => {
    if (type && type !== of) return [];
    const hits = search(list, itemText as Map<T, string>, q).filter(
      (item) => !label || item.topic === label,
    );
    return sort === "az" ? [...hits].sort(byAlphabet) : hits;
  };
  let code: Repo[] = [];
  if (!type || type === "code") {
    code = search(repos, repoText, q).filter((r) => !topic || r.kind === topic);
    if (sort === "az") code = [...code].sort(byAlphabet);
    if (sort === "language")
      code = [...code].sort((a, b) => a.language.localeCompare(b.language) || byAlphabet(a, b));
  }
  return {
    websites: pick("website", allSites),
    apps: pick("app", newestApps),
    programs: pick("program", programs),
    code,
  };
}

/** The project before and after the open one, in the order the visitor is looking at. */
export function neighbours(state: Explore): [NetworkItem | undefined, NetworkItem | undefined] {
  const found = find(state.type === "code" ? {} : state);
  let list: NetworkItem[] = [...found.websites, ...found.apps, ...found.programs];
  let at = list.findIndex((item) => item.id === state.open);
  if (at < 0) {
    list = [...allSites, ...newestApps, ...programs];
    at = list.findIndex((item) => item.id === state.open);
  }
  if (at < 0 || list.length < 2) return [undefined, undefined];
  return [list[(at - 1 + list.length) % list.length], list[(at + 1) % list.length]];
}
