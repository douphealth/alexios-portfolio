import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, X } from "lucide-react";
import portrait from "@/assets/alexios-portrait.webp";
import {
  caseStudies,
  mainSites,
  recentProjects,
  cloudflarePicks,
  mailto,
  GITHUB_URL,
  CONTACT_EMAIL,
} from "@/data/portfolio";
import { WebsiteCollection } from "@/components/site/WebsiteCollection";
import { AiIntro, Work, PromptLab, MoreWork } from "@/components/site/AiShowcase";
import { PortfolioIntro, LatestWork } from "@/components/site/PortfolioShowcase";
import { Reveal } from "@/components/site/Reveal";
import { preflight, type Check as PCheck } from "@/lib/preflight";
import { cn } from "@/lib/utils";

const base = "https://alexios-portfolio.pages.dev/";
const title = "Alexios Papaioannou | AI Tools, Agents & Product Engineering";
const description =
  "Explore Alexios Papaioannou’s AI projects, websites and apps, try the PromptGrade scoring engine, and see how he builds with source data and human review.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: base },
      { property: "og:type", content: "website" },
      { property: "og:image", content: base + "ai-stack.webp" },
      { property: "og:image:alt", content: "Three glass layers representing an AI workflow." },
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
  return (
    <>
      <AiIntro />
      <Work />
      <PromptLab />
      <MoreWork />
      <PortfolioIntro />
      <WebsiteCollection />
      <LatestWork />
      <Lab />
      <About />
      <Preflight />
      <Contact />
    </>
  );
}

function Lab() {
  return (
    <section id="lab" className="wrap other-tools" aria-label="Cloudflare builds">
      <div>
        <p className="small-label">Cloudflare builds</p>
        <h2>Tools to try</h2>
      </div>
      <div>
        {cloudflarePicks.map((p) => (
          <a target="_blank" rel="noreferrer" key={p.name} href={p.url}>
            <span>{p.name}</span>
            <p>{p.blurb}</p>
            <ArrowUpRight size={17} />
          </a>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="about-zone section-pad">
      <div className="wrap about-grid">
        <div>
          <img src={portrait} width={148} height={148} alt="Alexios Papaioannou" loading="lazy" />
          <p className="small-label">About me</p>
        </div>
        <div>
          <h2 id="about-title">I’m Alexios Papaioannou.</h2>
          <p>
            I run independent websites and build the software behind them. My starting point is
            usually a job I’ve had to do by hand: checking a prompt, comparing two records or
            working out why a page disappeared from search.
          </p>
          <p>
            With QuizForge, I want a model to draft the questions. With PromptGrade, I want a
            repeatable rule that I can inspect. Choosing between those two approaches is a big part
            of my work.
          </p>
          <div className="actions">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="text-link">
              Explore my GitHub <ArrowUpRight size={16} />
            </a>
            <Link to="/projects" className="text-link">
              Project atlas <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap section-pad contact-area">
      <div>
        <p className="small-label">Get in touch</p>
        <h2>
          What would you
          <br />
          like to <em>build?</em>
        </h2>
        <p>Tell me about the task, where it gets stuck and what a good result would look like.</p>
        <a className="text-link" href={mailto("Project enquiry")}>
          {CONTACT_EMAIL} <ArrowUpRight size={16} />
        </a>
      </div>
      <div>
        <Intake />
        <p className="draft-hint">
          Opens your email app so you can review the message before sending.
        </p>
      </div>
    </section>
  );
}
function Preflight() {
  const [val, setVal] = useState("");
  const [res, setRes] = useState<{
    checks: PCheck[];
    href?: string | undefined;
    error?: string | undefined;
  } | null>(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = preflight(val);
    setRes({ checks: r.checks, href: r.url?.href, error: r.error });
  };
  const passed = res?.checks.filter((c) => c.ok).length ?? 0;
  return (
    <section id="preflight" className="preflight-zone section-pad">
      <div className="wrap grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="small-label">Browser tool / Technical SEO</p>
          <h2 className="mt-4">Check a URL</h2>
          <p className="mt-8 max-w-lg text-lg opacity-80">
            Check a URL’s structure for common search issues. This tool doesn’t fetch the page or
            check whether Google indexed it.
          </p>
          <form onSubmit={submit} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="pf-url" className="sr-only">
              Your website URL
            </label>
            <input
              id="pf-url"
              value={val}
              maxLength={1024}
              onChange={(e) => {
                setVal(e.target.value);
                setRes(null);
              }}
              placeholder="example.com/your-page"
              className="min-w-0 flex-1 rounded-full border border-input bg-transparent px-6 py-3.5 placeholder:text-muted-foreground focus:border-sun focus:outline-none"
              inputMode="url"
              autoComplete="url"
            />
            <button className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-foreground transition hover:opacity-85">
              Create checklist <ArrowUpRight className="size-4" />
            </button>
          </form>
          <p className="eyebrow mt-4 opacity-60">Runs locally. Only share a public URL.</p>
        </Reveal>
        <div
          className="min-h-[15rem] rounded-2xl border border-border bg-card p-6"
          aria-live="polite"
        >
          {!res && (
            <div className="flex h-full flex-col items-center justify-center text-center opacity-60">
              <p className="font-display text-3xl italic">Your checklist appears here.</p>
              <p className="eyebrow mt-3">8 structural checks · instant</p>
            </div>
          )}
          {res?.error && <p className="text-sun">{res.error}</p>}
          {res && !res.error && (
            <div className="animate-rise">
              <div className="flex items-baseline justify-between gap-4 border-b border-primary-foreground/20 pb-4">
                <p className="truncate font-mono text-sm opacity-80">{res.href}</p>
                <p className="font-display text-4xl">
                  {passed}
                  <span className="text-xl opacity-60">/{res.checks.length}</span>
                </p>
              </div>
              <ul className="mt-4 space-y-3">
                {res.checks.map((c) => (
                  <li key={c.label} className="flex gap-3">
                    <span
                      className={cn(
                        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                        c.ok ? "bg-secondary text-foreground" : "bg-accent text-accent-foreground",
                      )}
                    >
                      {c.ok ? <Check className="size-3" /> : <X className="size-3" />}
                    </span>
                    <div>
                      <p className="font-medium">{c.label}</p>
                      <p className="text-sm opacity-70">{c.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("intake:url", {
                      detail: {
                        url: res.href,
                        checklist: res.checks
                          .map((c) => `${c.ok ? "✓" : "✗"} ${c.label}`)
                          .join("\n"),
                      },
                    }),
                  )
                }
                className="mt-6 inline-flex items-center gap-2 font-medium text-sun link-underline"
              >
                Add this URL and checklist to my enquiry <ArrowUpRight className="size-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Intake() {
  const [url, setUrl] = useState("");
  const [problem, setProblem] = useState("");
  const [email, setEmail] = useState("");
  const [checklist, setChecklist] = useState("");
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ url?: string; checklist?: string }>).detail;
      if (d.url) setUrl(d.url);
      if (d.checklist) setChecklist(d.checklist);
    };
    window.addEventListener("intake:url", on);
    return () => window.removeEventListener("intake:url", on);
  }, []);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Website: ${url}\nMain bottleneck: ${problem}\nReply to: ${email}${checklist ? `\n\nPreflight checklist:\n${checklist}` : ""}`;
    window.location.href = mailto(`Project enquiry — ${url || "website"}`, body);
  };
  const field =
    "w-full rounded-2xl border border-border bg-card px-5 py-3.5 placeholder:text-muted-foreground focus:border-foreground focus:outline-none";
  return (
    <form onSubmit={submit} className="grid gap-4 text-left">
      <div className="grid gap-3 sm:grid-cols-2">
        <label>
          <span className="eyebrow mb-1.5 block text-muted-foreground">
            Your website (optional)
          </span>
          <input
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setChecklist("");
            }}
            placeholder="example.com"
            inputMode="url"
            className={field}
          />
        </label>
        <label>
          <span className="eyebrow mb-1.5 block text-muted-foreground">Your email</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={field}
          />
        </label>
      </div>
      <label>
        <span className="eyebrow mb-1.5 block text-muted-foreground">
          What do you want to achieve?
        </span>
        <textarea
          required
          rows={3}
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="I want to build a tool that…"
          className={field}
        />
      </label>
      {checklist && <p className="eyebrow text-accent">✓ Preflight checklist attached</p>}
      <button className="btn hot mt-2">
        Open email draft <ArrowUpRight className="size-4" />
      </button>
    </form>
  );
}
