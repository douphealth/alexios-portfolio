/**
 * The logic of the list on /projects: what is in each kind, how search and filters combine,
 * and how the choice is written in the address so that it can be shared.
 */
import { buildKinds, builds, repoKinds, repos, type Build, type Repo } from "@/data/inventory";
import { kinds, type KindId } from "@/data/kinds";
import { allSites, byId, newestApps, programs, type NetworkItem } from "@/data/network";
import {
  appTopics,
  cloudflareParts,
  cloudflareSystems,
  siteTopics,
  type CloudflareSystem,
} from "@/data/portfolio";

export type Sort = "az" | "old";
export type Explore = {
  track?: KindId | undefined;
  topic?: string | undefined;
  q?: string | undefined;
  sort?: Sort | undefined;
  /** Id of the project whose details are open. */
  open?: string | undefined;
};

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type Topic = { value: string; label: string; count: number };
const topic = (label: string, count: number, value = slug(label)): Topic => ({
  value,
  label,
  count,
});

const topics: Record<KindId, Topic[]> = {
  websites: siteTopics.map((t) => topic(t, allSites.filter((s) => s.topic === t).length)),
  apps: appTopics.map((t) => topic(t, newestApps.filter((a) => a.topic === t).length)),
  workers: cloudflareParts.map(({ id }) =>
    topic(id, cloudflareSystems.filter((s) => s.parts.includes(id)).length),
  ),
  pages: buildKinds.map(({ kind, label }) =>
    topic(label, builds.filter((b) => b.kind === kind).length, kind),
  ),
  github: repoKinds.map(({ kind, label }) =>
    topic(label, repos.filter((r) => r.kind === kind).length, kind),
  ),
};

/** The filters of a kind. The value goes in the address, the label on the button. */
export const topicsOf = (track: KindId | undefined): Topic[] => (track ? topics[track] : []);

export function sortsOf(track: KindId | undefined): { value: Sort | undefined; label: string }[] {
  const az = { value: "az", label: "A to Z" } as const;
  if (track === "github")
    return [
      { value: undefined, label: "Last updated" },
      { value: "old", label: "Oldest first" },
      az,
    ];
  if (track === "apps") return [{ value: undefined, label: "Newest first" }, az];
  if (track === "websites") return [{ value: undefined, label: "Featured first" }, az];
  return [];
}

/**
 * Keeps only what the list understands, so a mistyped address still opens. Every key is
 * returned, because the router lays the result over the words in the address.
 */
export function readExplore(raw: Record<string, unknown>): Explore {
  const track = kinds.find((k) => k.id === raw["track"])?.id;
  // Links from before 2027 named the group by its label.
  const topic = topicsOf(track).find(
    (t) => t.value === raw["topic"] || t.label === raw["group"],
  )?.value;
  const q = typeof raw["q"] === "string" || typeof raw["q"] === "number" ? String(raw["q"]) : "";
  const sort = sortsOf(track).find((s) => s.value && s.value === raw["sort"])?.value;
  const open = byId(typeof raw["open"] === "string" ? raw["open"] : undefined)?.id;
  return { track, topic, q: q.trim() ? q.slice(0, 80) : undefined, sort, open };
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

const texts = new Map<object, string>();
const index = (thing: object, words: (string | undefined)[]) =>
  texts.set(thing, plain(words.filter(Boolean).join(" ")));
for (const i of [...allSites, ...newestApps, ...programs])
  index(i, [i.name, i.kind, i.topic, i.subject, i.who, i.does, i.gives, i.built, i.url]);
for (const s of cloudflareSystems)
  index(s, [s.name, s.does, s.detail, s.parts.join(" "), "cloudflare system"]);
for (const r of repos) index(r, [r.name, r.item, r.purpose, r.language, r.owner, "repository"]);
for (const b of builds) index(b, [b.name, b.url, b.purpose, "pages build"]);

/** Every word has to appear. Things with a word in their name come first. */
export function search<T extends { name: string }>(list: readonly T[], q: string): T[] {
  const words = plain(q).split(/\s+/).filter(Boolean);
  if (!words.length) return [...list];
  const hits = list.filter((x) => words.every((word) => texts.get(x)!.includes(word)));
  const named = (x: T) => words.some((word) => plain(x.name).includes(word));
  return [...hits.filter(named), ...hits.filter((x) => !named(x))];
}

const byAlphabet = (a: { name: string }, b: { name: string }) =>
  a.name.localeCompare(b.name, "en", { sensitivity: "base", numeric: true });

export type Found = {
  websites: NetworkItem[];
  apps: NetworkItem[];
  workers: CloudflareSystem[];
  pages: Build[];
  github: Repo[];
};

/** Everything that matches the chosen kind, topic and words, in the chosen order. */
export function find({ track, topic, q = "", sort }: Explore): Found {
  const label = topicsOf(track).find((t) => t.value === topic)?.label;
  function pick<T extends { name: string }>(
    kind: KindId,
    list: readonly T[],
    fits: (x: T) => boolean,
  ): T[] {
    if (track && track !== kind) return [];
    const hits = search(list, q).filter((x) => !label || fits(x));
    return sort === "az" ? hits.sort(byAlphabet) : hits;
  }
  const github = pick("github", repos, (r) => r.kind === topic);
  if (sort === "old") github.sort((a, b) => a.created.localeCompare(b.created) || byAlphabet(a, b));
  else if (!sort && !q.trim()) github.sort((a, b) => b.updated.localeCompare(a.updated));
  return {
    websites: pick("websites", allSites, (s) => s.topic === label),
    apps: pick("apps", newestApps, (a) => a.topic === label),
    workers: pick("workers", cloudflareSystems, (s) => s.parts.some((part) => part === label)),
    pages: pick("pages", builds, (b) => b.kind === topic),
    github,
  };
}

/** The project before and after the open one, in the order the visitor is looking at. */
export function neighbours(state: Explore): [NetworkItem | undefined, NetworkItem | undefined] {
  const found = find(state);
  let list: NetworkItem[] = [...found.websites, ...found.apps];
  let at = list.findIndex((item) => item.id === state.open);
  if (at < 0) {
    list = [...allSites, ...newestApps, ...programs];
    at = list.findIndex((item) => item.id === state.open);
  }
  if (at < 0 || list.length < 2) return [undefined, undefined];
  return [list[(at - 1 + list.length) % list.length], list[(at + 1) % list.length]];
}
