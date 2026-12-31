import { useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, RotateCcw, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { caseStudies, promptSamples } from "@/data/portfolio";
import { scorePrompt, RUBRIC } from "@/lib/promptScore";
import { CaseArt } from "./Illustrations";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="work-section wrap">
      <div className="section-lead">
        <div>
          <h2 id="work-heading">AI tools that show their work</h2>
          <p>
            Five case studies: the problem, what I built, and what the code does and doesn’t prove.
            The drawings are illustrations; 91 is PromptGrade’s score for its sample prompt.
          </p>
        </div>
      </div>
      <div className="ai-deck">
        {caseStudies.map((c) => (
          <article className="case-card" key={c.slug}>
            <Link to="/work/$slug" params={{ slug: c.slug }} className="case-main">
              <div className="case-visual">
                <CaseArt slug={c.slug} steps={c.steps} />
              </div>
              <div className="case-body">
                <p className="case-kicker">{c.kicker}</p>
                <h3>{c.name}</h3>
                <p>{c.tagline}</p>
              </div>
            </Link>
            <div className="case-actions">
              <Link to="/work/$slug" params={{ slug: c.slug }} aria-label={"Case study: " + c.name}>
                Case study <ArrowRight size={15} />
              </Link>
              {c.live && (
                <a
                  href={c.live}
                  rel="noreferrer"
                  target="_blank"
                  aria-label={"Open project: " + c.name}
                >
                  Open project <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </article>
        ))}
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
          This score measures prompt structure. It can’t tell you if an answer will be accurate. The
          live PromptGrade app uses a newer version, so its score can differ.{" "}
          <a
            className="inline-link"
            href={caseStudies[0]!.proof!.url}
            target="_blank"
            rel="noreferrer"
          >
            Read the scoring report
          </a>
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
            <span className="score-subnote">Choose a dimension to inspect the scoring rules.</span>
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
                Starts at {rubric.base} points. Only matched rules change the score, capped between
                0 and 100.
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
  );
}
