import { useCallback } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Work } from "@/components/site/AiShowcase";
import { CloudflareSystems } from "@/components/site/CloudflareSystems";
import { CodeArchive } from "@/components/site/CodeArchive";
import { Contact } from "@/components/site/Contact";
import { LatestWork } from "@/components/site/PortfolioShowcase";
import { ProjectMap } from "@/components/site/ProjectMap";
import { ProjectPanel } from "@/components/site/ProjectPanel";
import { Services } from "@/components/site/Services";
import { TryTools } from "@/components/site/TryTools";
import { Wall } from "@/components/site/Wall";
import { WebsiteCollection } from "@/components/site/WebsiteCollection";
import { kindOf } from "@/data/kinds";
import { byId } from "@/data/network";
import { caseStudies, GITHUB_URL, mainSites, recentProjects } from "@/data/portfolio";
import { openLink, type Change } from "@/lib/openLink";

const base = "https://alexios-portfolio.pages.dev/";
const title = "Alexios Papaioannou | AI Tools, Agents & Product Engineering";
const description = `One person’s ${mainSites.length} websites, ${recentProjects.length} apps, Cloudflare systems and ${kindOf("github").count} public repositories, with a picture of each and a map of how they connect.`;
export const Route = createFileRoute("/")({
  validateSearch: (raw: Record<string, unknown>): { open?: string | undefined } => ({
    open: byId(typeof raw["open"] === "string" ? raw["open"] : undefined)?.id,
  }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: base },
      { property: "og:type", content: "website" },
      { property: "og:image", content: base + "share.jpg" },
      {
        property: "og:image:alt",
        content: "A wall of pictures of the websites and apps by Alexios Papaioannou.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: base }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": base + "#alexios",
              name: "Alexios Papaioannou",
              url: base,
              jobTitle: "Independent founder and AI product builder",
              sameAs: [GITHUB_URL],
              knowsAbout: [
                "Prompt evaluation",
                "AI-assisted publishing",
                "AI agents",
                "Cloudflare Workers",
                "Technical SEO",
                "Product engineering",
              ],
            },
            {
              "@type": "CollectionPage",
              "@id": base,
              name: title,
              description,
              author: { "@id": base + "#alexios" },
              mainEntity: {
                "@type": "ItemList",
                name: "Selected engineering projects",
                numberOfItems: caseStudies.length,
                itemListElement: caseStudies.map((c, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: c.name,
                  url: base + "work/" + c.slug,
                })),
              },
              hasPart: [
                ...mainSites.map((site) => ({
                  "@type": "WebSite",
                  name: site.name,
                  url: site.url,
                })),
                ...recentProjects.map((app) => ({
                  "@type": "WebApplication",
                  name: app.name,
                  url: app.url,
                })),
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const state = Route.useSearch();
  const navigate = useNavigate();
  const change = useCallback<Change>(
    ({ open }, how) =>
      navigate({ to: "/", search: { open }, replace: !!how?.keep, resetScroll: false }),
    [navigate],
  );
  const link = openLink(state, change);
  return (
    <>
      <Wall link={link} />
      <ProjectMap link={link} />
      <Work />
      <WebsiteCollection link={link} />
      <LatestWork link={link} />
      <CloudflareSystems />
      <CodeArchive />
      <Services link={link} />
      <TryTools />
      <About />
      <Contact />
      <ProjectPanel item={byId(state.open)} state={state} change={change} />
    </>
  );
}
