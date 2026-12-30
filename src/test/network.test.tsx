import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { NetworkMap, SHOW_EVENT } from "@/components/site/NetworkMap";
import { Logic, Programs, Results } from "@/components/site/HowItWorks";
import { projects } from "@/data/portfolio";
import {
  allApps,
  allSites,
  byName,
  counted,
  everything,
  families,
  journeys,
  programs,
  rules,
  thumb,
} from "@/data/network";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    params,
  }: {
    to: string;
    children: ReactNode;
    params?: { slug: string };
  }) => <a href={to.replace("$slug", params?.slug ?? "")}>{children}</a>,
}));

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(cleanup);

describe("The map of everything", () => {
  it("includes every project of the portfolio once, and nothing without a record", () => {
    const names = everything.map((x) => x.name);
    expect(new Set(names).size).toBe(names.length);
    expect(new Set(everything.map((x) => x.id)).size).toBe(names.length);
    for (const p of projects) expect(names).toContain(p.name);
    expect(allSites).toHaveLength(10);
    expect(allApps).toHaveLength(37);
  });

  it("has a light picture for every website and app", () => {
    for (const item of [...allSites, ...allApps]) {
      const file = resolve("public" + item.shot!.src);
      expect(existsSync(resolve("public" + thumb(item))), item.name).toBe(true);
      expect(existsSync(file), item.name).toBe(true);
      expect(statSync(file).size, item.name).toBeLessThanOrEqual(46_000);
    }
  });

  it("shows who it is for, what it does and what it gives for any choice", () => {
    const { container } = render(<NetworkMap />);
    const button = (id: string) =>
      [...container.querySelectorAll<HTMLButtonElement>("button[aria-controls]")].find(
        (b) => (b.querySelector("b") ?? b.querySelector("span"))?.textContent === id,
      )!;
    for (const item of everything) {
      fireEvent.click(button(item.name));
      const card = container.querySelector("article")!;
      expect(card.getAttribute("aria-label")).toBe(`About ${item.name}`);
      const program = programs.find((p) => p.id === item.id);
      const facts = program
        ? [program.watches, program.decides, program.stops]
        : [item.who, item.does, item.gives];
      for (const text of [...facts, item.built]) expect(card.textContent).toContain(text);
      const open = card.querySelector("a.btn");
      if (item.url) expect(open?.getAttribute("href")).toBe(item.url);
      else expect(open).toBeNull();
    }
  });

  it("walks from a website to its app and back, and opens a project another section points at", () => {
    render(<NetworkMap />);
    const { site, apps } = families[1]!;
    fireEvent.click(screen.getAllByRole("button", { name: new RegExp("^" + site.name) })[0]!);
    fireEvent.click(screen.getByRole("button", { name: apps[0]!.name }));
    const card = within(screen.getByRole("article", { name: `About ${apps[0]!.name}` }));
    fireEvent.click(card.getByRole("button", { name: site.name }));
    expect(screen.getByRole("article")).toHaveAccessibleName(`About ${site.name}`);
    fireEvent(window, new CustomEvent(SHOW_EVENT, { detail: "CabinVolt" }));
    expect(screen.getByRole("article")).toHaveAccessibleName("About CabinVolt");
  });

  it("only names projects that exist in the questions, rules and figures", () => {
    for (const name of [
      ...journeys.flatMap((j) => [j.site, j.app, j.program]),
      ...rules.flatMap((r) => r.seen),
      ...counted.map((c) => c.item),
    ])
      expect(byName(name), name).toBeDefined();
    render(
      <>
        <Logic />
        <Results />
        <Programs />
      </>,
    );
    for (const j of journeys) {
      fireEvent.click(screen.getByRole("button", { name: j.question }));
      expect(screen.getByText(j.appText)).toBeInTheDocument();
      for (const check of j.checks) expect(screen.getByText(check)).toBeInTheDocument();
    }
  });

  it("keeps private tools, private addresses and other people’s work out", () => {
    expect(JSON.stringify([everything, journeys, rules, counted])).not.toMatch(
      /mission.?control|writer.?control|link.?forge|backlink|social-growth|webmarketingbooks|poreia|alexandra|command-center|workers\.dev/i,
    );
  });
});
