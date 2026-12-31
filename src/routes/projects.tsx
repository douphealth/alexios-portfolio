import { useCallback } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Explorer } from "@/components/site/Explorer";
import { category, readExplore } from "@/lib/explore";
import type { Change } from "@/lib/openLink";

const page = "https://alexios-portfolio.pages.dev/projects";
const description =
  "Every website, app, program and public repository by Alexios Papaioannou, with pictures. Search by need, filter by topic and open the details of each one.";

export const Route = createFileRoute("/projects")({
  validateSearch: readExplore,
  head: ({ match }) => {
    const { type } = match.search;
    const title = `${type ? category(type).label : "All Projects: Websites, Apps, Programs & Code"} | Alexios Papaioannou`;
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

const titles = {
  website: "Websites",
  app: "Apps",
  program: "Programs behind the websites",
  code: "Public repositories",
};

function AllProjects() {
  const state = Route.useSearch();
  const navigate = useNavigate();
  const change = useCallback<Change>(
    (search, how) =>
      navigate({ to: "/projects", search, replace: !!how?.keep, resetScroll: false }),
    [navigate],
  );
  return (
    <div className="explore explore-page">
      <h1 className="wrap">{state.type ? titles[state.type] : "Everything I’ve built"}</h1>
      <Explorer state={state} change={change} />
    </div>
  );
}
