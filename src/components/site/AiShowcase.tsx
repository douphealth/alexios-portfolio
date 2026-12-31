import { useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Cloud,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { caseStudies, cloudflareSystems, heroLayers, promptSamples } from "@/data/portfolio";
import { kinds } from "@/data/kinds";
import { scorePrompt, RUBRIC } from "@/lib/promptScore";
import { CaseArt } from "./Illustrations";
import { KindIcon } from "./Kind";
import portrait from "@/assets/alexios-portrait.webp";

export function AiIntro() {
  const [layer, setLayer] = useState(1);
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
            I build AI tools
            <br />
            that show
            <br />
            <em>their work.</em>
          </h1>
          <p>
            From scoring a prompt to choosing an agent skill, I build software that shows you what
            it checked and what still needs your judgment.
          </p>
          <div className="actions">
            <a href="#ecosystem" className="btn hot">
              See all my projects <ArrowDown size={17} />
            </a>
            <a href="#prompt-lab" className="btn quiet">
              <Play size={14} fill="currentColor" /> Try the prompt lab
            </a>
          </div>
        </div>
        <div
          className="hero-figure"
          role="group"
          aria-label="Explore the three layers of an AI workflow"
        >
          <div className="hero-art">
            <picture>
              <source media="(max-width: 700px)" srcSet="/ai-stack-mobile.webp" />
              <img
                src="/ai-stack.webp"
                width="1254"
                height="1254"
                alt="Three translucent layers illustrating source material, a model and human review."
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
            <span>0{layer + 1} / 03</span>
            <p>{heroLayers[layer]!.copy}</p>
          </div>
        </div>
      </div>

      <nav className="wrap kind-index" aria-label="Kinds of project">
        <ul>
          {kinds.map((k) => (
            <li key={k.id} data-kind={k.id}>
              <a href={"#" + k.hash}>
                <KindIcon kind={k.id} />
                <strong>{k.count}</strong>
                <span>
                  {k.label} <small>{k.short}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="work-section wrap section-pad">
      <div className="section-lead">
        <div>
          <h2 id="work-heading">Case studies</h2>
          <p>
            Five projects explained: the problem, what I built, and what the code does and doesn’t
            prove. The drawings are illustrations; 91 is PromptGrade’s score for its sample prompt.
          </p>
        </div>
      </div>
      <div className="ai-deck">
        {caseStudies.slice(0, 3).map((c) => (
          <article className="case-card" key={c.slug}>
            <Link to="/work/$slug" params={{ slug: c.slug }} className="case-main">
              <div className="case-visual">
                <CaseArt slug={c.slug} steps={c.steps} />
              </div>
              <div className="case-body">
                <p className="case-kicker">{c.kicker}</p>
                <h3>
                  {c.name}
                  <ArrowUpRight size={22} />
                </h3>
                <p>{c.tagline}</p>
              </div>
            </Link>
            <div className="case-actions">
              <Link to="/work/$slug" params={{ slug: c.slug }} aria-label={"Case study: " + c.name}>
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
      <div className="systems">
        {caseStudies.slice(3).map((c) => {
          const system = cloudflareSystems.find((s) => s.caseStudy === c.slug);
          return (
            <Link key={c.slug} to="/work/$slug" params={{ slug: c.slug }} className="system-row">
              <div>
                <h3>{c.name}</h3>
                {system && (
                  <span className="system-parts">
                    <Cloud size={14} aria-hidden="true" /> {system.parts.join(", ")}
                  </span>
                )}
              </div>
              <p>{c.built}</p>
              <ArrowUpRight size={20} />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

const RADAR_SHORT: Record<string, string> = {
  clarity: "Clarity",
  structure: "Structure",
  specificity: "Specific",
  tokenEfficiency: "Tokens",
  reasoning: "Reason",
  outputControl: "Output",
  edgeCases: "Guards",
  reusability: "Reuse",
};

function PromptRadar({
  dimensions,
  activeKey,
  empty,
  onSelect,
}: {
  dimensions: ReturnType<typeof scorePrompt>["dimensions"];
  activeKey: string;
  empty: boolean;
  onSelect: (key: string) => void;
}) {
  const cx = 110;
  const cy = 110;
  const maxR = 72;
  const count = dimensions.length;

  const pointAt = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const polygonPoints = dimensions
    .map((d, i) => {
      const p = pointAt(i, empty ? 0.04 : Math.max(d.score, 6) / 100);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      viewBox="-14 0 248 220"
      className="prompt-radar"
      role="img"
      aria-label="Your prompt’s eight scores drawn as a radar chart. The same scores are listed below."
    >
      {[0.25, 0.5, 0.75, 1].map((ring) => {
        const pts = dimensions
          .map((_, i) => {
            const p = pointAt(i, ring);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          })
          .join(" ");
        return (
          <polygon
            key={ring}
            points={pts}
            fill="none"
            stroke="var(--ap-lab-border)"
            strokeWidth={ring === 1 ? 1.2 : 0.9}
          />
        );
      })}
      {dimensions.map((d, i) => {
        const outer = pointAt(i, 1);
        const label = pointAt(i, 1.27);
        const active = d.key === activeKey;
        return (
          <g key={d.key}>
            <line
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke={active ? "var(--ap-orange)" : "var(--ap-lab-border)"}
              strokeWidth={active ? 1.4 : 0.9}
            />
            <text
              x={label.x}
              y={label.y + 3}
              textAnchor="middle"
              fontSize="10.5"
              fill={active ? "var(--ap-orange)" : "var(--ap-lab-muted)"}
              fontWeight={active ? 700 : 500}
              style={{ cursor: "pointer" }}
              onClick={() => onSelect(d.key)}
            >
              {RADAR_SHORT[d.key] ?? d.label.slice(0, 6)}
            </text>
          </g>
        );
      })}
      <polygon
        points={polygonPoints}
        fill="var(--ap-orange)"
        fillOpacity={empty ? 0.08 : 0.22}
        stroke="var(--ap-orange)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {dimensions.map((d, i) => {
        const p = pointAt(i, empty ? 0.04 : Math.max(d.score, 6) / 100);
        const active = d.key === activeKey;
        return (
          <circle
            key={d.key}
            cx={p.x}
            cy={p.y}
            r={active ? 4.5 : 3}
            fill={active ? "var(--ap-orange)" : "var(--ap-lab-card)"}
            stroke="var(--ap-orange)"
            strokeWidth="1.6"
            style={{ cursor: "pointer" }}
            onClick={() => onSelect(d.key)}
          />
        );
      })}
    </svg>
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
            <div className="score-head score-head-radar">
              <div>
                <span className="score-label">Structure score</span>
                <p aria-live="polite" aria-atomic="true">
                  {empty ? "—" : result.overallScore}
                  <small> / 100</small>
                </p>
                <span className="score-subnote">
                  Choose a dimension to inspect the scoring rules.
                </span>
              </div>
              <PromptRadar
                dimensions={result.dimensions}
                activeKey={detail}
                empty={empty}
                onSelect={setDetail}
              />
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
