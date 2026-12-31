import type { ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LatestWork } from "@/components/site/PortfolioShowcase";
import { Services } from "@/components/site/Services";
import { Wall } from "@/components/site/Wall";
import { builds, repos } from "@/data/inventory";
import { kinds } from "@/data/kinds";
import { hues } from "@/data/light";
import { allApps, allSites, byName, newestApps } from "@/data/network";
import { appTopics, caseStudies, mainSites, projects, recentProjects } from "@/data/portfolio";
import { services } from "@/data/services";
import { openLink } from "@/lib/openLink";
import { apart, COLUMNS, sectors, STEP, tiles } from "@/lib/wall";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));

const change = vi.fn();
const link = openLink({}, change);
beforeEach(() => {
  change.mockClear();
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("The wall", () => {
  it("hangs every website and app once, without an overlap or a gap", () => {
    expect(new Set(tiles.map((tile) => tile.item.id)).size).toBe(tiles.length);
    expect(tiles).toHaveLength(mainSites.length + recentProjects.length);
    const cells = new Set<string>();
    const take = (column: number, row: number) => {
      const cell = column + ":" + row;
      expect(cells.has(cell), cell).toBe(false);
      cells.add(cell);
    };
    for (const sector of sectors) {
      expect(sector.count).toBe(sector.tiles.length);
      for (let row = 0; row < sector.labelRows; row++) take(sector.start, row);
      for (const { column, row, size } of sector.tiles)
        for (let c = 0; c < size; c++) for (let r = 0; r < size; r++) take(column + c, row + r);
    }
    expect(cells.size).toBe(COLUMNS * 3);
    expect(apart(359, 2)).toBe(3);
    expect(STEP * COLUMNS).toBeCloseTo(360);
  });

  it("opens a project, moves with the arrow keys and counts every kind", () => {
    const { container } = render(<Wall link={link} />);
    const stop = () => container.querySelectorAll<HTMLElement>('.wall-tile[tabindex="0"]');
    expect(stop()).toHaveLength(1);
    const before = stop()[0]!;
    act(() => before.focus());
    fireEvent.keyDown(before, { key: "ArrowRight" });
    expect(document.activeElement).not.toBe(before);
    expect(stop()).toHaveLength(1);
    fireEvent.click(document.activeElement!);
    expect(change).toHaveBeenCalledWith({
      open: (document.activeElement as HTMLElement).dataset["id"],
    });
    const tally = screen.getByRole("list", { name: "Kinds of project" });
    for (const kind of kinds)
      expect(
        within(tally).getByRole("link", { name: new RegExp(`^${kind.count} ?${kind.label}`) }),
      ).toHaveAttribute("href", "#" + kind.hash);
  });

  it("has a measured light for every picture", () => {
    for (const { item } of tiles) expect(hues[item.shot!.src], item.name).toBeTypeOf("number");
  });
});

describe("Portfolio discovery", () => {
  it("shows every app under its topic with a link to its details", () => {
    render(<LatestWork link={link} />);
    for (const topic of appTopics) {
      const apps = recentProjects.filter((app) => app.group === topic);
      const section = within(screen.getByRole("region", { name: topic }));
      expect(section.getAllByRole("listitem")).toHaveLength(apps.length);
      for (const app of apps)
        expect(section.getByRole("link", { name: new RegExp("^" + app.name) })).toHaveAttribute(
          "href",
          "/projects?open=" + byName(app.name).id,
        );
    }
  });

  it("has a full record for every website and app and proves each service with one", () => {
    expect(allSites.map((s) => s.name).sort()).toEqual(mainSites.map((s) => s.name).sort());
    expect(newestApps).toHaveLength(recentProjects.length);
    expect(allApps).toHaveLength(recentProjects.length);
    for (const item of [...allSites, ...allApps])
      for (const text of [item.who, item.does, item.gives, item.built])
        expect(text.length, item.name).toBeGreaterThan(8);
    render(<Services link={link} />);
    for (const { title } of services)
      expect(screen.getByRole("button", { name: title })).toBeInTheDocument();
  });

  it("lists every project once and keeps private tools off the site", () => {
    const urls = projects.flatMap((p) => p.url ?? []);
    expect(new Set(urls).size).toBe(urls.length);
    expect(new Set(projects.map((p) => p.name)).size).toBe(projects.length);
    const everything = JSON.stringify([urls, repos.map((r) => r.name), builds.map((b) => b.url)]);
    for (const word of ["command-center", "control-plane", "dashboard", "-config", "localhost"])
      expect(everything).not.toContain(word);
  });
});
