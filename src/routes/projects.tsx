import { useCallback } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Explorer } from "@/components/site/Explorer";
import { ProjectPanel } from "@/components/site/ProjectPanel";
import { kindOf } from "@/data/kinds";
import { byId } from "@/data/network";
import { readExplore } from "@/lib/explore";
import type { Change } from "@/lib/openLink";

const page = "https://alexios-portfolio.pages.dev/projects";
const description =
  "Every website, app, Cloudflare system, build and public repository by Alexios Papaioannou, with pictures. Search, filter by topic and open the details of each one.";

export const Route = createFileRoute("/projects")({
  validateSearch: readExplore,
  head: ({ match }) => {
    const { track } = match.search;
    const title = `${track ? kindOf(track).label : "All Projects: Websites, Apps, Systems & Code"} | Alexios Papaioannou`;
    return {
      links: [{ rel: "canonical", href: page }],
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: page },
        { property: "og:type", content: "website" },
        { property: "og:image", content: "https://alexios-portfolio.pages.dev/share.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: AllProjects,
});

export function AllProjects() {
  const state = Route.useSearch();
  const navigate = useNavigate();
  const change = useCallback<Change>(
    (search, how) =>
      navigate({ to: "/projects", search, replace: !!how?.keep, resetScroll: false }),
    [navigate],
  );
  return (
    <div className="explore-page">
      <h1 className="wrap">{state.track ? kindOf(state.track).label : "Everything I’ve built"}</h1>
      <Explorer state={state} change={change} />
      <ProjectPanel item={byId(state.open)} state={state} change={change} />
    </div>
  );
}
