import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { afterEach, describe, expect, it, vi } from "vitest";
import { builds, repoKinds, repos } from "@/data/inventory";
import { kinds } from "@/data/kinds";
import { allSites, newestApps } from "@/data/network";
import { appTopics, cloudflareSystems } from "@/data/portfolio";
import { find, readExplore, sortsOf, topicsOf } from "@/lib/explore";
import { Route as rootRoute } from "@/routes/__root";
import { AllProjects, Route as projectsRoute } from "@/routes/projects";

vi.mock("@/routes/__root", async () => {
  const { createRootRoute } = await import("@tanstack/react-router");
  return { Route: createRootRoute() };
});

afterEach(cleanup);

function open(url: string) {
  const root = rootRoute as never as { addChildren: (c: unknown[]) => never };
  const page = projectsRoute.update({
    id: "/projects",
    path: "/projects",
    getParentRoute: () => rootRoute,
    component: AllProjects,
  } as never);
  const router = createRouter({
    routeTree: root.addChildren([page]),
    history: createMemoryHistory({ initialEntries: [url] }),
    context: { queryClient: new QueryClient() },
  } as never);
  render(<RouterProvider router={router as never} />);
  return router as unknown as { state: { location: { search: Record<string, unknown> } } };
}

describe("All projects page", () => {
  it("shows every kind in its own section with its count", async () => {
    open("/projects");
    for (const { label, count } of kinds)
      expect(await screen.findByRole("heading", { name: `${label} ${count}` })).toBeInTheDocument();
  });

  it("opens a topic from a link, old links included, and keeps the choice in the address", async () => {
    const topic = appTopics[0]!;
    const router = open(`/projects?track=apps&group=${encodeURIComponent(topic)}`);
    const size = newestApps.filter((app) => app.topic === topic).length;
    expect(await screen.findByRole("status")).toHaveTextContent(`${size} results`);
    const tabs = screen.getByRole("group", { name: "Kind of project" });
    fireEvent.click(within(tabs).getByRole("button", { name: /^Websites/ }));
    await waitFor(() => expect(router.state.location.search["track"]).toBe("websites"));
    expect(await screen.findByRole("status")).toHaveTextContent(`${allSites.length} results`);
  });

  it("searches across kinds and recovers from an empty result", async () => {
    open("/projects?track=nonsense");
    const field = await screen.findByRole("searchbox");
    fireEvent.change(field, { target: { value: "no such project" } });
    fireEvent.click(await screen.findByRole("button", { name: "Show everything" }));
    expect(field).toHaveValue("");
    fireEvent.change(field, { target: { value: "foodscan" } });
    await waitFor(() => expect(screen.queryByRole("heading", { name: /^Websites/ })).toBeNull());
    for (const kind of ["Apps and tools", "Cloudflare systems", "Repositories", "Pages builds"])
      expect(screen.getByRole("heading", { name: new RegExp("^" + kind) })).toBeInTheDocument();
  });
});

describe("Search and filters", () => {
  it("covers each kind once with its topics and finds everything without words", () => {
    const all = find({});
    expect(all.websites).toHaveLength(allSites.length);
    expect(all.apps).toHaveLength(newestApps.length);
    expect(all.workers).toHaveLength(cloudflareSystems.length);
    expect(all.pages).toHaveLength(builds.length);
    expect(all.github).toHaveLength(repos.length);
    for (const track of ["websites", "apps", "pages", "github"] as const) {
      const sum = topicsOf(track).reduce((n, topic) => n + topic.count, 0);
      expect(sum).toBe(all[track].length);
      for (const { value, count } of topicsOf(track))
        expect(find({ track, topic: value })[track]).toHaveLength(count);
    }
    for (const { value, count } of topicsOf("workers"))
      expect(find({ track: "workers", topic: value }).workers).toHaveLength(count);
  });

  it("reads only what it understands from an address", () => {
    expect(readExplore({ track: "github", topic: repoKinds[0]!.kind, q: 7, sort: "old" })).toEqual({
      track: "github",
      topic: repoKinds[0]!.kind,
      q: "7",
      sort: "old",
      open: undefined,
    });
    expect(Object.values(readExplore({ track: "x", topic: "y", open: "z" })).some(Boolean)).toBe(
      false,
    );
    expect(sortsOf(undefined)).toHaveLength(0);
    const oldest = find({ track: "github", sort: "old" }).github.map((repo) => repo.created);
    expect(oldest).toEqual([...oldest].sort());
  });
});
