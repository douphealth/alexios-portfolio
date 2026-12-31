import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import type { ReactNode } from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { FrontPage } from "@/components/site/FrontPage";
import { ProjectPanel } from "@/components/site/ProjectPanel";
import { Services } from "@/components/site/Services";
import { ownRepos, repoKinds, repos, repoUrl } from "@/data/inventory";
import {
  allApps,
  allSites,
  byName,
  counted,
  everything,
  frontApps,
  highlights,
  programs,
  rules,
  thumb,
} from "@/data/network";
import { appTopics, caseStudies, projects, siteTopics } from "@/data/portfolio";
import { services } from "@/data/services";
import { categories } from "@/lib/explore";
import { openLink } from "@/lib/openLink";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    params,
    search,
    hash,
    ...rest
  }: {
    to: string;
    children: ReactNode;
    params?: { slug: string };
    search?: Record<string, string | undefined>;
    hash?: string;
  }) => {
    const query = new URLSearchParams(
      Object.entries(search ?? {}).flatMap(([key, value]) => (value ? [[key, value]] : [])),
    ).toString();
    const href = to.replace("$slug", params?.slug ?? "");
    return (
      <a href={href + (query && "?" + query) + (hash ? "#" + hash : "")} {...rest}>
        {children}
      </a>
    );
  },
}));

beforeAll(() => {
  Element.prototype.scrollTo = vi.fn() as typeof Element.prototype.scrollTo;
});
afterEach(cleanup);
const link = openLink({}, vi.fn());

describe("The records behind the site", () => {
  it("includes every project of the portfolio once, and nothing without a record", () => {
    const names = everything.map((x) => x.name);
    expect(new Set(names).size).toBe(names.length);
    expect(new Set(everything.map((x) => x.id)).size).toBe(names.length);
    for (const p of projects) expect(names).toContain(p.name);
    expect(categories.map((c) => c.count)).toEqual([10, 37, 5, 79]);
    for (const site of allSites) expect(siteTopics).toContain(site.topic);
    for (const app of allApps) expect(appTopics).toContain(app.topic);
  });

  it("has a light picture for every website and app", () => {
    for (const item of [...allSites, ...allApps]) {
      const file = resolve("public" + item.shot!.src);
      expect(existsSync(resolve("public" + thumb(item))), item.name).toBe(true);
      expect(existsSync(file), item.name).toBe(true);
      expect(statSync(file).size, item.name).toBeLessThanOrEqual(46_000);
    }
  });

  it("gives every repository a purpose, a date and one place, and links apps to their code", () => {
    expect(new Set(repos.map(repoUrl)).size).toBe(repos.length);
    for (const repo of repos) {
      expect(repo.purpose, repo.name).toMatch(/^[A-Z].{15,}\.$/);
      expect(repo.updated, repo.name).toMatch(/^20\d\d-\d\d-\d\d/);
      expect(repo.language, repo.name).not.toBe("");
      if (repo.item) expect(byName(repo.item), repo.name).toBeDefined();
      if (repo.item && repo.kind === "live") expect(byName(repo.item).repo).toBe(repoUrl(repo));
    }
    expect(repoKinds.flatMap(({ kind }) => repos.filter((r) => r.kind === kind))).toHaveLength(
      repos.length,
    );
    expect(ownRepos.some((repo) => repo.kind === "fork")).toBe(false);
  });

  it("only names projects that exist in the services, rules, figures and choices", () => {
    for (const name of [
      ...services.flatMap((s) => s.proof),
      ...rules.flatMap((r) => r.seen),
      ...counted.map((c) => c.item),
    ])
      expect(byName(name), name).toBeDefined();
    for (const topic of appTopics)
      expect(frontApps.filter((app) => app.topic === topic)).toHaveLength(2);
    expect(new Set(highlights).size).toBe(9);
  });

  it("keeps private tools, private addresses and other people’s work out", () => {
    const text = JSON.stringify([everything, repos, services, rules, counted, caseStudies]);
    expect(text).not.toMatch(
      /mission.?control|writer.?control|link.?forge|backlink|social-growth|webmarketingbooks|poreia|alexandra|command-center|control-plane|openclaw-config|aeo-optimization|amazon-optimization|workers\.dev|192\.168\./i,
    );
  });
});

describe("What a visitor sees of them", () => {
  it("shows all four categories, every topic and every website on the first screen", () => {
    const { container } = render(<FrontPage link={link} />);
    const heads = [...container.querySelectorAll(".index-head a")];
    expect(heads).toHaveLength(categories.length);
    for (const [i, { label, count, type }] of categories.entries()) {
      expect(heads[i]).toHaveTextContent(`${count} ${label}`);
      expect(heads[i]).toHaveAttribute("href", "/projects?type=" + type);
    }
    for (const item of [...allSites, ...frontApps, ...programs])
      expect(container.querySelector(`.index a[href="/projects?open=${item.id}"]`)).not.toBeNull();
    const topics = [...container.querySelectorAll(".index-topics li > a:first-child")];
    expect(topics.map((x) => x.textContent)).toEqual(
      appTopics.map((topic) => topic + " " + allApps.filter((app) => app.topic === topic).length),
    );
  });

  it("says who each project is for, what it does and what it gives, with its real links", () => {
    for (const item of everything) {
      render(<ProjectPanel item={item} state={{ open: item.id }} change={vi.fn()} />);
      const panel = document.querySelector<HTMLElement>("[role=dialog]")!;
      expect(panel).toHaveAccessibleName(item.name);
      const program = programs.find((p) => p.id === item.id);
      const facts = program
        ? [program.watches, program.decides, program.stops]
        : [item.who, item.does, item.gives];
      for (const text of [...facts, item.built]) expect(panel).toHaveTextContent(text);
      const links = [...panel.querySelectorAll(".actions a")];
      const open = links.find((a) => a.textContent!.trim() === "Open " + item.name) ?? null;
      if (item.url) expect(open).toHaveAttribute("href", item.url);
      else expect(open).toBeNull();
      const code = links.find((a) => a.textContent!.trim() === "Code") ?? null;
      if (item.repo) expect(code).toHaveAttribute("href", item.repo);
      else expect(code).toBeNull();
      cleanup();
    }
  }, 20_000);

  it("backs every service with three projects and opens one at a time", () => {
    const { container } = render(<Services link={link} />);
    expect(container.querySelectorAll(".proof a")).toHaveLength(services.length * 3);
    const buttons = [...container.querySelectorAll<HTMLElement>("h3 button")];
    for (const [i, service] of services.entries()) {
      if (i) fireEvent.click(buttons[i]!);
      expect(buttons[i]).toHaveTextContent(service.title);
      const open = container.querySelectorAll(".service-body:not([hidden])");
      expect(open).toHaveLength(1);
      expect(open[0]).toHaveTextContent(service.text);
    }
  });
});
