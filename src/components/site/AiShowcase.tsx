import { useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Github,
  RotateCcw,
  X,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { caseStudies, heroLayers, promptSamples, GITHUB_URL } from "@/data/portfolio";
import { scorePrompt, RUBRIC } from "@/lib/promptScore";
import { allApps, allSites, programs, thumb, type NetworkItem } from "@/data/network";
import { CaseArt } from "./Illustrations";
import { showOnMap, signs } from "./NetworkMap";
import portrait from "@/assets/alexios-portrait.webp";

/** Five pictures for each layer of the first screen, chosen for how different they are. */
const pictured = (names: string[], from: NetworkItem[]) =>
  names.map((name) => from.find((item) => item.name === name)!);
const layers = [
  {
    count: allSites.length,
    items: pictured(
      [
        "Mystical Digits",
        "FrenchyFab",
        "Affiliate Marketing for Success",
        "Efficient GPT Prompts",
        "GearUpToGrow",
      ],
      allSites,
    ),
  },
  {
    count: allApps.length,
    items: pictured(["Roadmuse", "Kind Tide", "Pithami", "Homeswitch", "Your Year"], allApps),
  },
  { count: programs.length, items: programs },
];

export function AiIntro() {
  const [layer, setLayer] = useState(0);
  const { count, items } = layers[layer]!;
  const { title, copy } = heroLayers[layer]!;
  return (
    <section className="ap-hero" aria-labelledby="ap-heading">
      <div className="wrap hero-spread">
        <div className="hero-message">
          <a href="#about" className="byline">
            <img src={portrait} width="44" height="44" alt="" />
            <span>
              <b>Alexios Papaioannou</b>Independent founder &amp; AI builder
            </span>
          </a>
          <h1 id="ap-heading">
            Websites, apps
            <br />
            and the programs
            <br />
            <em>behind them.</em>
          </h1>
          <p>
            I publish {allSites.length} websites, build the apps that answer what an article can’t,
            and write the programs that keep it all working. One person, start to finish.
          </p>
          <div className="actions">
            <a href="#map" className="btn hot">
              See it all on one map <ArrowDown size={17} />
            </a>
            <a href="#logic" className="btn quiet">
              How it fits together
            </a>
          </div>
        </div>
        <div className="hero-figure" role="group" aria-label="The three layers of my work">
          <div className="hero-art">
            <picture>
              <source media="(max-width: 700px)" srcSet="/ai-stack-mobile.webp" />
              <img
                src="/ai-stack.webp"
                width="1254"
                height="1254"
                alt="Three layers of glass, one above the other."
                fetchPriority="high"
              />
            </picture>
            {heroLayers.map((item, i) => (
              <button
                type="button"
                aria-pressed={i === layer}
                aria-controls="layer-note"
                className={"layer-pin layer-" + i}
                key={item.title}
                onClick={() => setLayer(i)}
              >
                <i aria-hidden="true" />
                <span>{item.title}</span>
              </button>
            ))}
          </div>
          <div id="layer-note" aria-live="polite">
            <p>
              <b>
                {count} {title.toLowerCase()}
              </b>{" "}
              {copy}
            </p>
          </div>
          <div className="layer-strip" key={title}>
            {items.map((item) => {
              const program = programs.find((p) => p.id === item.id);
              const Sign = program && signs[program.sign];
              return (
                <button
                  type="button"
                  key={item.id}
                  className={Sign ? "layer-sign" : undefined}
                  aria-label={"Show " + item.name + " on the map"}
                  title={item.name}
                  onClick={() => showOnMap(item.name)}
                >
                  {Sign ? (
                    <Sign size={26} strokeWidth={1.6} aria-hidden="true" />
                  ) : (
                    <img src={thumb(item)} alt="" width={160} height={90} decoding="async" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="work-section wrap section-pad">
      <div className="section-lead">
        <div>
          <h2 id="work-heading">Five projects, up close</h2>
        </div>
        <Link to="/projects" className="text-link">
          All projects <ArrowRight size={16} />
        </Link>
      </div>
      <div className="ai-deck">
        {caseStudies.slice(0, 3).map((c) => (
          <article className="case-card" key={c.slug}>
            <Link to="/work/$slug" params={{ slug: c.slug }} className="case-main">
              <div className="case-visual">
                <CaseArt slug={c.slug} steps={c.steps} />
              </div>
              <div className="case-body">
                <p className="case-topic">{c.kicker}</p>
                <h3>
                  {c.name}
                  <ArrowUpRight size={22} />
                </h3>
                <p>{c.tagline}</p>
              </div>
            </Link>
            <div className="case-actions">
              <Link
                to="/work/$slug"
                params={{ slug: c.slug }}
                aria-label={"Read the " + c.name + " case study"}
              >
                Case study <ArrowRight size={15} />
              </Link>
              <a
                href={c.live}
                rel="noreferrer"
                target="_blank"
                aria-label={"Open project: " + c.name}
              >
                Open project <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="more-cases">
        {caseStudies.slice(3).map((c) => (
          <Link key={c.slug} to="/work/$slug" params={{ slug: c.slug }} className="system-row">
            <h3>{c.name}</h3>
            <p>{c.built}</p>
            <ArrowUpRight size={20} />
          </Link>
        ))}
        <a className="text-link" href={GITHUB_URL} target="_blank" rel="noreferrer">
          <Github size={17} /> Public code on GitHub <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}

export function PromptLab() {
  const [draft, setDraft] = useState<string>(promptSamples[1].text);
  const [detail, setDetail] = useState("edgeCases");
  const input = useRef<HTMLTextAreaElement>(null);
  const result = useMemo(() => scorePrompt(draft), [draft]);
  const current = result.dimensions.find((d) => d.key === detail)!;
  const rubric = RUBRIC.find((d) => d.key === detail)!;
  const empty = !draft.trim();
  return (
    <section id="prompt-lab" className="lab-area section-pad" aria-labelledby="lab-heading">
      <div className="wrap">
        <div className="section-lead">
          <div>
            <p className="small-label">Try one here: PromptGrade</p>
            <h2 id="lab-heading">Put a prompt to the test</h2>
          </div>
          <a
            href={caseStudies[0]!.proof!.url}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Read the scoring report <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="lab-grid">
          <div className="lab-input">
            <p>
              Try the same task three ways, or edit the text yourself. The eight checks run in your
              browser. No prompt is sent to a model.
            </p>
            <div className="sample-picker" role="group" aria-label="Choose an example prompt">
              {promptSamples.map((s) => (
                <button
                  type="button"
                  aria-pressed={s.text === draft}
                  onClick={() => setDraft(s.text)}
                  key={s.label}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="draft-box">
              <label htmlFor="prompt-text">
                Your prompt <span>English rubric</span>
              </label>
              <textarea
                id="prompt-text"
                ref={input}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={7}
                maxLength={4000}
                placeholder="Enter your prompt here…"
                autoComplete="off"
                spellCheck={false}
                aria-describedby="lab-caveat"
              />
              <div>
                <span>{draft.length.toLocaleString("en-US")} / 4,000</span>
                <button
                  type="button"
                  onClick={() => {
                    setDraft("");
                    input.current?.focus();
                  }}
                  disabled={empty}
                >
                  <RotateCcw size={14} />
                  Clear
                </button>
              </div>
            </div>
            <p id="lab-caveat">
              This score measures prompt structure. It can’t tell you if an answer will be accurate.
              The live PromptGrade app uses a newer version, so its score can differ.
            </p>
          </div>
          <div className="lab-report">
            <div className="score-head">
              <div>
                <span className="case-topic">Structure score</span>
                <p aria-live="polite" aria-atomic="true">
                  {empty ? "—" : result.overallScore}
                  <small> / 100</small>
                </p>
              </div>
              <p>Choose a dimension to inspect the scoring rules.</p>
            </div>
            <div className="dimensions" role="group" aria-label="Inspect scoring dimensions">
              {result.dimensions.map((d) => (
                <button
                  type="button"
                  key={d.key}
                  onClick={() => setDetail(d.key)}
                  aria-pressed={detail === d.key}
                  aria-controls="score-breakdown"
                >
                  <span>
                    {d.label}
                    <b>{empty ? "—" : d.score}</b>
                  </span>
                  <i>
                    <span style={{ width: (empty ? 0 : d.score) + "%" }} />
                  </i>
                </button>
              ))}
            </div>
            <div className="score-detail" id="score-breakdown" aria-live="polite">
              <strong>{current.label}</strong>
              <p>{empty ? "Enter a prompt to see its score." : current.feedback}</p>
              {!empty && (
                <details key={detail}>
                  <summary>
                    How the score adds up <ChevronDown size={14} />
                  </summary>
                  <p>
                    Starts at {rubric.base} points. Only matched rules change the score, capped
                    between 0 and 100.
                  </p>
                  <ul>
                    {current.checks?.map((c) => (
                      <li key={c.label}>
                        {c.passed ? (
                          <Check size={14} aria-label="Matched" />
                        ) : (
                          <X size={14} aria-label="Not matched" />
                        )}
                        <span>{c.label}</span>
                        <b>{c.passed ? (c.points > 0 ? "+" : "") + c.points : "—"}</b>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
