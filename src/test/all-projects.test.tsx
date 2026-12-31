import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { afterEach, describe, expect, it, vi } from "vitest";
import { kindOf } from "@/data/kinds";
import { classifyRepo, repos } from "@/data/inventory";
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
  return router as unknown as { state: { location: { search: unknown } } };
}

describe("All projects page", () => {
  it("shows every kind in its own section with its count", async () => {
    open("/projects");
    for (const id of ["websites", "apps", "workers", "pages", "github"] as const) {
      const { label, count } = kindOf(id);
      expect(await screen.findByRole("heading", { name: `${label} ${count}` })).toBeInTheDocument();
    }
  });

  it("opens one group from a link and keeps the choice in the address", async () => {
    const group = classifyRepo(repos[0]!);
    const router = open(`/projects?track=github&group=${encodeURIComponent(group)}`);
    const size = repos.filter((r) => classifyRepo(r) === group).length;
    const section = await screen.findByRole("region", { name: `Repositories ${size}` });
    expect(within(section).getAllByRole("listitem")).toHaveLength(size);
    const tabs = screen.getByRole("group", { name: "Kind of project" });
    fireEvent.click(within(tabs).getByRole("button", { name: /^Websites/ }));
    await waitFor(() => expect(router.state.location.search).toEqual({ track: "websites" }));
    expect(await screen.findByRole("region", { name: "Websites 10" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: /^Repositories/ })).toBeNull();
  });

  it("searches across kinds, ignores an unknown kind and recovers from no results", async () => {
    open("/projects?track=nonsense&group=nothing");
    const box = await screen.findByRole("searchbox");
    fireEvent.change(box, { target: { value: "foodscan" } });
    expect(screen.getByRole("region", { name: /^Apps and tools/ })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: /^Cloudflare systems/ })).toBeInTheDocument();
    fireEvent.change(box, { target: { value: "no such project" } });
    expect(screen.getByRole("status")).toHaveTextContent("0 results");
    fireEvent.click(screen.getByRole("button", { name: "Clear the search" }));
    expect(await screen.findByRole("region", { name: "Websites 10" })).toBeInTheDocument();
  });
});
