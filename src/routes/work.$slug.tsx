import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies, cloudflareSystems, mailto } from "@/data/portfolio";
import { CaseArt } from "@/components/site/Illustrations";
import { KindIcon } from "@/components/site/Kind";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const study = caseStudies.find((c) => c.slug === params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.study;
    const title = s ? `${s.title} | Alexios Papaioannou` : "Case study | Alexios Papaioannou";
    const desc = s?.tagline ?? "Source-backed case study.";
    return {
      links: s
        ? [{ rel: "canonical", href: `https://alexios-portfolio.pages.dev/work/${s.slug}` }]
        : [],
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:image", content: "https://alexios-portfolio.pages.dev/ai-stack.webp" },
        ...(s
          ? [{ property: "og:url", content: "https://alexios-portfolio.pages.dev/work/" + s.slug }]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { study: s } = Route.useLoaderData();
  const i = caseStudies.findIndex((c) => c.slug === s.slug);
  const next = caseStudies[(i + 1) % caseStudies.length]!;
  const edge = cloudflareSystems.find((w) => w.caseStudy === s.slug);
  const sections = [
    { h: "Why it matters", b: s.why },
    { h: "What was built", b: s.implementation },
    { h: "What is verified", b: s.evidence },
  ];
  return (
    <article className="story pt-32">
      <div className="wrap">
        <Link
          to="/"
          hash="work"
          className="story-back inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> All case studies
        </Link>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="animate-rise">
            <p className="case-kicker">{s.kicker}</p>
            <h1 className="mt-5 text-5xl font-medium leading-[1.05] md:text-7xl">
              {s.name}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-6 max-w-xl font-display text-2xl italic text-muted-foreground">
              {s.tagline}
            </p>
            <p className="story-steps">
              {s.steps.map((step, idx) => (
                <span key={step}>
                  {step}
                  {idx < s.steps.length - 1 && <ArrowRight size={14} aria-label="then" />}
                </span>
              ))}
            </p>
            {edge && (
              <p className="story-parts">
                <KindIcon kind="workers" size={16} /> Runs on Cloudflare: {edge.parts.join(", ")}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {s.repo && (
                <a
                  href={s.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-ink-foreground transition hover:bg-accent"
                >
                  View source code <ArrowUpRight className="size-4" />
                </a>
              )}
              {s.live && (
                <a
                  href={s.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2.5 text-sm transition hover:bg-foreground hover:text-background"
                >
                  Visit project <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-border shadow-card">
            <CaseArt slug={s.slug} steps={s.steps} />
            <figcaption className="border-t border-border bg-secondary px-4 py-2.5 text-sm text-muted-foreground">
              {s.slug === "promptgrade"
                ? "Illustration with the real score of the safeguarded sample prompt"
                : "Illustration of the steps, not a screenshot"}
            </figcaption>
          </figure>
        </div>

        <div className="mt-24 divide-y divide-border border-y border-border">
          {sections.map((x) => (
            <Reveal key={x.h} className="grid gap-4 py-10 md:grid-cols-[1fr_1.6fr] md:gap-12">
              <h2 className="text-3xl">{x.h}</h2>
              <div>
                <p className="text-lg leading-relaxed text-muted-foreground">{x.b}</p>
                {x.b === s.evidence && s.proof && (
                  <a className="text-link mt-5" href={s.proof.url} rel="noreferrer" target="_blank">
                    {s.proof.label}
                    <ArrowUpRight size={16} />
                  </a>
                )}
                {x.b === s.evidence && s.slug === "promptgrade" && (
                  <Link to="/" hash="prompt-lab" className="text-link mt-5">
                    Try the scoring engine <ArrowUpRight size={16} />
                  </Link>
                )}
                {x.b === s.implementation && s.technologies && (
                  <div className="story-tags">
                    {s.technologies.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="my-16 rounded-2xl bg-primary p-6 text-primary-foreground md:p-14">
          <h2 className="text-4xl md:text-5xl">How I’d test it</h2>
          <p className="mt-6 max-w-2xl text-lg opacity-85">{s.measurement}</p>
          <a
            href={mailto(`Project like ${s.name}`)}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm text-accent-foreground transition hover:opacity-85"
          >
            Discuss a related project <ArrowUpRight className="size-4" />
          </a>
        </Reveal>

        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          className="group mb-24 flex items-end justify-between border-t border-border pt-8"
        >
          <div>
            <p className="text-muted-foreground">Next case study</p>
            <p className="mt-2 font-display text-4xl transition group-hover:text-accent md:text-6xl">
              {next.name}
            </p>
          </div>
          <ArrowUpRight className="size-10 transition group-hover:rotate-45" />
        </Link>
      </div>
    </article>
  );
}
