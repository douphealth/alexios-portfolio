import { useCallback, useEffect } from "react";
import { createFileRoute, useLocation, useNavigate } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { CaseStudies } from "@/components/site/CaseStudies";
import { Contact } from "@/components/site/Contact";
import { Explorer } from "@/components/site/Explorer";
import { FrontPage } from "@/components/site/FrontPage";
import { Services } from "@/components/site/Services";
import { ownRepos } from "@/data/inventory";
import { allApps, allSites, programs } from "@/data/network";
import { caseStudies, GITHUB_URL } from "@/data/portfolio";
import { readExplore } from "@/lib/explore";
import { openLink, type Change } from "@/lib/openLink";

const base = "https://alexios-portfolio.pages.dev/";
const title = "Alexios Papaioannou | Websites, Apps & the Programs Behind Them";
const description = `Everything Alexios Papaioannou builds, in one place: ${allSites.length} websites, ${allApps.length} apps, ${programs.length} programs and ${ownRepos.length} public repositories. See what each one does and what he can build for you.`;

export const Route = createFileRoute("/")({
  validateSearch: readExplore,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: base },
      { property: "og:type", content: "website" },
      { property: "og:image", content: base + "share.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Websites, apps and the programs behind them, by Alexios Papaioannou.",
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
                ...allSites.map((site) => ({
                  "@type": "WebSite",
                  name: site.name,
                  url: site.url,
                })),
                ...allApps.map((app) => ({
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

/** Sections that moved to their own page. Old links still lead to them. */
const moved = ["prompt-lab", "lab", "preflight"];

function Home() {
  const state = Route.useSearch();
  const navigate = useNavigate();
  const change = useCallback<Change>(
    (search, how) => navigate({ to: "/", search, replace: !!how?.keep, resetScroll: false }),
    [navigate],
  );
  const hash = useLocation({ select: (location) => location.hash });
  useEffect(() => {
    if (moved.includes(hash)) navigate({ to: "/try", hash, replace: true });
  }, [hash, navigate]);
  const link = openLink(state, change);
  return (
    <>
      <FrontPage link={link} />
      <section id="explore" className="explore" aria-labelledby="explore-title">
        <h2 id="explore-title" className="wrap">
          Take a closer look
        </h2>
        <Explorer home state={state} change={change} />
      </section>
      <Services link={link} />
      <CaseStudies />
      <About />
      <Contact />
    </>
  );
}
