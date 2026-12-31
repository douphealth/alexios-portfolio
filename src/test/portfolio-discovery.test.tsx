import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LatestWork } from "@/components/site/PortfolioShowcase";
import { appTopics, caseStudies, projects, recentProjects } from "@/data/portfolio";
import { pagesProjects, repos } from "@/data/inventory";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));

afterEach(cleanup);

describe("Portfolio discovery", () => {
  it("shows the six newest apps with a picture, then every other app once as a short row", () => {
    const { container } = render(<LatestWork />);
    expect(screen.getAllByRole("listitem")).toHaveLength(6);
    expect(screen.getAllByRole("img")).toHaveLength(6);
    fireEvent.click(screen.getByRole("button", { name: `Show all ${recentProjects.length}` }));
    expect(screen.getAllByRole("listitem")).toHaveLength(recentProjects.length);
    expect(screen.getAllByRole("img")).toHaveLength(6);
    for (const p of recentProjects) {
      expect(container.querySelectorAll(`li a[href="${p.url}"]`).length).toBeGreaterThan(0);
      expect(projects).toContain(p);
    }
    expect(screen.queryByRole("button", { name: /^Show all/ })).toBeNull();
  });

  it("filters by topic without mixing website and source links", () => {
    render(<LatestWork />);
    for (const topic of appTopics) {
      const apps = recentProjects.filter((p) => p.group === topic);
      fireEvent.click(screen.getByRole("button", { name: topic }));
      expect(screen.getAllByRole("listitem")).toHaveLength(apps.length);
      for (const p of apps) {
        expect(screen.getByRole("img", { name: p.shot.alt })).toHaveAttribute("src", p.shot.src);
        expect(
          screen.getByRole("link", { name: `Visit ${p.name} at ${new URL(p.url).host}` }),
        ).toHaveAttribute("href", p.url);
        const source = screen.queryByRole("link", { name: `Code of ${p.name} on GitHub` });
        if (p.repo) expect(source).toHaveAttribute("href", p.repo);
        else expect(source).toBeNull();
      }
    }
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(6);
  });

  it("lists every project once and keeps private tools off the site", () => {
    const urls = projects.flatMap((p) => p.url ?? []);
    expect(new Set(urls).size).toBe(urls.length);
    expect(new Set(projects.map((p) => p.name)).size).toBe(projects.length);
    const everything = JSON.stringify([projects, caseStudies, repos, pagesProjects]);
    expect(everything).not.toMatch(
      /mission.?control|writer.?control|link.?forge|backlink|social-growth|webmarketingbooks|poreia/i,
    );
  });
});
