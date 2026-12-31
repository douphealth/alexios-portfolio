import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CloudflareSystems } from "@/components/site/CloudflareSystems";
import { CodeArchive } from "@/components/site/CodeArchive";
import { ProjectMap } from "@/components/site/ProjectMap";
import {
  classifyPagesProject,
  classifyRepo,
  familyOf,
  pagesClusters,
  pagesProjects,
  repoClusters,
  repos,
} from "@/data/inventory";
import { kindOf, kinds } from "@/data/kinds";
import { connectedTo, projectMap } from "@/data/map";
import {
  appsOnSite,
  caseStudies,
  cloudflareParts,
  cloudflareSystems,
  hostOf,
  mainSites,
  recentProjects,
  rootDomain,
} from "@/data/portfolio";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    params,
    search,
    className,
  }: {
    to: string;
    children: ReactNode;
    params?: { slug?: string };
    search?: Record<string, string>;
    className?: string;
  }) => (
    <a
      className={className}
      href={
        to.replace("$slug", params?.slug ?? "") + (search ? "?" + new URLSearchParams(search) : "")
      }
    >
      {children}
    </a>
  ),
}));

afterEach(cleanup);

describe("One set of kinds", () => {
  it("counts every kind from its own data, in one order", () => {
    expect(kinds.map((k) => k.id)).toEqual(["websites", "apps", "workers", "pages", "github"]);
    expect(kindOf("websites").count).toBe(mainSites.length);
    expect(kindOf("apps").count).toBe(recentProjects.length);
    expect(kindOf("workers").count).toBe(cloudflareSystems.length);
    expect(kindOf("pages").count).toBe(pagesProjects.length);
    expect(kindOf("github").count).toBe(repos.length);
  });

  it("puts every repository and Pages build in a known group, once", () => {
    for (const repo of repos) expect(repoClusters).toContain(classifyRepo(repo));
    for (const page of pagesProjects) expect(pagesClusters).toContain(classifyPagesProject(page));
    expect(new Set(repos.map((r) => r.url.toLowerCase())).size).toBe(repos.length);
    expect(new Set(pagesProjects.map((p) => p.url)).size).toBe(pagesProjects.length);
    expect(new Set(repos.map((r) => familyOf(r.url))).size).toBeLessThan(repos.length);
  });
});

describe("Project map", () => {
  it("only draws a line for a shared domain or a shared address", () => {
    const byId = new Map(projectMap.nodes.map((n) => [n.id, n]));
    expect(byId.size).toBe(projectMap.nodes.length);
    expect(byId.size).toBe(mainSites.length + recentProjects.length + cloudflareSystems.length);
    for (const { from, to } of projectMap.links) {
      const [a, b] = [byId.get(from)!, byId.get(to)!];
      if (b.kind === "apps") expect(rootDomain(b.url!)).toBe(rootDomain(a.url!));
      else expect(hostOf(b.url!)).toBe(hostOf(a.url!));
    }
    expect(appsOnSite("https://gearuptofit.com/").map((a) => a.name)).toContain("FoodScan");
  });

  it("follows a project’s lines and shows its links until the selection is cleared", () => {
    const { container } = render(<ProjectMap />);
    const node = container.querySelector<HTMLButtonElement>('.map-node[data-kind="websites"]')!;
    const site = mainSites.find((s) => s.name === node.textContent)!;
    fireEvent.click(node);
    expect(node).toHaveAttribute("aria-pressed", "true");
    const detail = within(container.querySelector<HTMLElement>("#map-detail")!);
    expect(detail.getByText(site.blurb)).toBeInTheDocument();
    expect(detail.getByRole("link", { name: "Open" })).toHaveAttribute("href", site.url);
    const lit = container.querySelectorAll('.map-node[data-on="true"]');
    expect(lit).toHaveLength(connectedTo(site.url).size);
    fireEvent.click(detail.getByRole("button", { name: "Clear selection" }));
    expect(node).toHaveAttribute("aria-pressed", "false");
    expect(container.querySelector(".map-node[data-on]")).toBeNull();
  });

  it("highlights the projects with a case study and counts each study once", () => {
    const { container } = render(<ProjectMap />);
    fireEvent.click(screen.getByRole("button", { name: `Has a case study ${caseStudies.length}` }));
    const lit = [...container.querySelectorAll('.map-node[data-on="true"] > span')];
    expect(lit).toHaveLength(projectMap.nodes.filter((n) => n.study).length);
  });
});

describe("Cloudflare systems and code", () => {
  it("lists each system with the parts it uses and a link to its public code", () => {
    render(<CloudflareSystems />);
    const parts = cloudflareParts.map((p) => p.id);
    for (const system of cloudflareSystems) {
      const row = screen.getByRole("heading", { name: system.name }).closest("tr")!;
      const used = [...row.querySelectorAll('td[data-used="true"] .parts-name')];
      expect(used.map((c) => c.textContent)).toEqual(parts.filter((p) => system.parts.includes(p)));
      expect(within(row).getByRole("link", { name: "Code" })).toHaveAttribute("href", system.repo);
    }
    expect(JSON.stringify(cloudflareSystems)).not.toMatch(
      /mission.?control|writer.?control|link.?forge|backlink|social-growth|webmarketingbooks|poreia/i,
    );
  });

  it("draws one square per record and links every group to its list", () => {
    const { container } = render(<CodeArchive />);
    expect(container.querySelectorAll('[data-kind="pages"] .squares a')).toHaveLength(
      pagesProjects.length,
    );
    expect(container.querySelectorAll('[data-kind="github"] .squares a')).toHaveLength(
      repos.length,
    );
    const lists = screen.getAllByRole("link", { name: /^See the list/ });
    expect(
      lists.map((a) => new URL(a.getAttribute("href")!, "https://x.test").searchParams),
    ).toEqual([
      ...pagesClusters.map((group) => new URLSearchParams({ track: "pages", group })),
      ...repoClusters.map((group) => new URLSearchParams({ track: "github", group })),
    ]);
  });
});
