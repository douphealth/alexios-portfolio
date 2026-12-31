import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CloudflareSystems } from "@/components/site/CloudflareSystems";
import { CodeArchive } from "@/components/site/CodeArchive";
import { ProjectMap } from "@/components/site/ProjectMap";
import { builds, repoKinds, repos, repoUrl } from "@/data/inventory";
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
import { openLink } from "@/lib/openLink";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    params,
  }: {
    to: string;
    children: ReactNode;
    params?: { slug?: string };
  }) => <a href={to.replace("$slug", params?.slug ?? "")}>{children}</a>,
}));

const link = openLink({}, () => undefined);
afterEach(cleanup);

describe("One set of kinds", () => {
  it("counts every kind from its own data, in one order", () => {
    expect(kinds.map((k) => k.id)).toEqual(["websites", "apps", "workers", "github", "pages"]);
    expect(kindOf("websites").count).toBe(mainSites.length);
    expect(kindOf("apps").count).toBe(recentProjects.length);
    expect(kindOf("workers").count).toBe(cloudflareSystems.length);
    expect(kindOf("github").count).toBe(repos.length);
    expect(kindOf("pages").count).toBe(builds.length);
  });

  it("lists every repository and build once, with real dates", () => {
    expect(new Set(repos.map((repo) => repoUrl(repo).toLowerCase())).size).toBe(repos.length);
    expect(new Set(builds.map((build) => build.url)).size).toBe(builds.length);
    for (const repo of repos) {
      // A fork brings along the pushes from before it was made.
      if (repo.kind !== "fork") expect(repo.created <= repo.updated, repo.name).toBe(true);
      expect(repo.purpose.length, repo.name).toBeGreaterThan(10);
    }
  });
});

describe("Project map", () => {
  it("only draws a line for a shared domain or a shared address", () => {
    const byId = new Map(projectMap.nodes.map((n) => [n.id, n]));
    expect(byId.size).toBe(projectMap.nodes.length);
    expect(byId.size).toBe(mainSites.length + recentProjects.length + cloudflareSystems.length);
    for (const { from, to } of projectMap.links) {
      const [a, b] = [byId.get(from)!, byId.get(to)!];
      if (b.kind === "workers") expect(a.url).toBe(b.url);
      else expect(rootDomain(a.url!)).toBe(rootDomain(b.url!));
    }
    for (const n of projectMap.nodes) expect(n.row).toBeLessThan(projectMap.rows);
  });

  it("follows one line without lighting its neighbours", () => {
    const site = mainSites.find((s) => appsOnSite(s.url).length > 1)!;
    const [app, other] = appsOnSite(site.url);
    const lit = connectedTo(app!.url);
    expect(lit.has(site.url)).toBe(true);
    expect(lit.has(other!.url)).toBe(false);
    expect(connectedTo(site.url).has(other!.url)).toBe(true);
  });

  it("shows the details of a selected project and filters by what exists", () => {
    render(<ProjectMap link={link} />);
    const [node] = projectMap.nodes.filter((n) => n.study && n.repo && n.kind === "workers");
    const buttons = screen.getAllByRole("button", { name: new RegExp("^" + node!.name) });
    fireEvent.click(buttons.at(-1)!);
    expect(screen.getByText(node!.blurb)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Case study" })).toHaveAttribute(
      "href",
      "/work/" + node!.study,
    );
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(screen.queryByText(node!.blurb)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: `Has a case study ${caseStudies.length}` }));
    expect(screen.getAllByRole("button").filter((b) => b.dataset["on"] === "true").length).toBe(
      projectMap.nodes.filter((n) => n.study).length,
    );
  });
});

describe("Cloudflare systems", () => {
  it("states used and unused parts in words and links only to public code", () => {
    render(<CloudflareSystems />);
    const rows = screen.getAllByRole("row").slice(1);
    expect(rows).toHaveLength(cloudflareSystems.length);
    for (const [i, row] of rows.entries()) {
      const system = cloudflareSystems[i]!;
      expect(within(row).getAllByText("used")).toHaveLength(system.parts.length);
      expect(within(row).getAllByRole("cell")).toHaveLength(cloudflareParts.length);
      expect(within(row).getByRole("link", { name: "Code" })).toHaveAttribute("href", system.repo);
      if (system.live) expect(hostOf(system.live)).not.toMatch(/dashboard|admin/);
    }
  });
});

describe("Public code", () => {
  it("draws one block for each repository and filters the list under it", () => {
    const { container } = render(<CodeArchive />);
    expect(container.querySelectorAll(".skyline-months a")).toHaveLength(repos.length);
    const list = () => container.querySelectorAll(".repo-list:not(.build-list) li").length;
    expect(list()).toBe(12);
    fireEvent.click(screen.getByRole("button", { name: `Show all ${repos.length} repositories` }));
    expect(list()).toBe(repos.length);
    const versions = repos.filter((repo) => repo.kind === "version").length;
    fireEvent.click(screen.getByRole("button", { name: `Other versions ${versions}` }));
    expect(list()).toBe(versions);
    expect(container.querySelectorAll(".skyline-months a[data-off=false]")).toHaveLength(versions);
    fireEvent.click(screen.getByRole("button", { name: `Other versions ${versions}` }));
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "no such code" } });
    expect(screen.getByText(/No repository matches/)).toBeInTheDocument();
  });

  it("gives every kind of repository a share and keeps the builds in one list", () => {
    const { container } = render(<CodeArchive />);
    for (const { kind } of repoKinds) expect(repos.some((repo) => repo.kind === kind)).toBe(true);
    expect(container.querySelectorAll(".build-list li")).toHaveLength(builds.length);
  });
});
