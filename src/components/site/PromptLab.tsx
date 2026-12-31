import { useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, RotateCcw, X } from "lucide-react";
import { caseStudies, promptSamples } from "@/data/portfolio";
import { scorePrompt, RUBRIC } from "@/lib/promptScore";

export function PromptLab() {
  const [draft, setDraft] = useState<string>(promptSamples[1].text);
  const [detail, setDetail] = useState("edgeCases");
  const input = useRef<HTMLTextAreaElement>(null);
  const result = useMemo(() => scorePrompt(draft), [draft]);
  const current = result.dimensions.find((d) => d.key === detail)!;
  const rubric = RUBRIC.find((d) => d.key === detail)!;
  const empty = !draft.trim();
  return (
    <section id="prompt-lab" className="lab-area" aria-labelledby="lab-heading">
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
