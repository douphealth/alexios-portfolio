import { useId } from "react";
import { promptSamples } from "@/data/portfolio";
import { scorePrompt } from "@/lib/promptScore";
const demoScore = scorePrompt(promptSamples[2].text).overallScore;

/** Original project illustrations. Only the sample rubric value is computed; no live metrics. */
export function CaseArt({ slug, steps }: { slug: string; steps: [string, string, string] }) {
  const id = useId().replace(/:/g, "");
  const isPrompt = slug === "promptgrade",
    isQuiz = slug === "quizforge-ai",
    isAgent = slug === "openclaw-skills-hub";
  const tint = isPrompt ? "#ff8b53" : isQuiz ? "#7eddbc" : isAgent ? "#baa3ff" : "#ff995d";
  return (
    <svg
      viewBox="0 0 480 270"
      className="case-svg"
      role="img"
      aria-label={
        isPrompt
          ? "Illustration of the safeguarded example’s prompt structure score: " +
            demoScore +
            " out of 100."
          : "Illustrative workflow: " + steps.join(", ")
      }
    >
      <defs>
        <radialGradient id={id + "bg"} cx=".5" cy=".45" r=".72">
          <stop stopColor={tint} stopOpacity=".23" />
          <stop offset="1" stopColor={tint} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "glass"} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor={tint} stopOpacity=".39" />
          <stop offset=".45" stopColor={tint} stopOpacity=".06" />
          <stop offset="1" stopColor={tint} stopOpacity=".3" />
        </linearGradient>
        <pattern id={id + "grid"} width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="7.5" cy="7.5" r=".82" fill={tint} opacity=".35" />
        </pattern>
      </defs>
      <path fill="#101114" d="M0 0h480v270H0z" />
      <path fill={"url(#" + id + "bg)"} d="M0 0h480v270H0z" />
      <path fill={"url(#" + id + "grid)"} d="M0 0h480v270H0z" />
      <g stroke={tint} strokeWidth="1.2" fill="none">
        {isPrompt ? (
          <g>
            {[73, 109, 117].map((r) => (
              <circle key={r} cx="240" cy="135" r={r} strokeOpacity=".22" />
            ))}
            {Array.from({ length: 80 }, (_, i) => (
              <path
                key={i}
                d={"M240 38v" + (i % 5 === 0 ? 18 : 11)}
                strokeWidth={i % 5 === 0 ? 3.5 : 2.4}
                opacity={i / 80 < demoScore / 100 ? 1 : 0.17}
                transform={"rotate(" + (i * 3.65 - 144) + " 240 135)"}
              />
            ))}
            <circle cx="240" cy="135" r="66" fill={"url(#" + id + "glass)"} strokeOpacity=".4" />
            <text
              x="240"
              y="146"
              stroke="none"
              fill="white"
              textAnchor="middle"
              fontSize="57"
              fontWeight="550"
              letterSpacing="-3"
            >
              {demoScore}
            </text>
            <text
              x="240"
              y="166"
              fill={tint}
              stroke="none"
              fontSize="9"
              textAnchor="middle"
              letterSpacing="2"
            >
              / 100
            </text>
            <path d="M70 135h60M350 135h60" strokeDasharray="2 4" />
            <circle cx="66" cy="135" r="3" fill={tint} />
            <circle cx="414" cy="135" r="3" fill={tint} />
          </g>
        ) : isQuiz ? (
          <g transform="rotate(-9 240 135)">
            {[0, 1, 2].map((n) => (
              <g key={n} transform={"translate(" + (n - 1) * 25 + " " + (n - 1) * -9 + ")"}>
                <rect
                  x="139"
                  y="60"
                  width="203"
                  height="158"
                  rx="14"
                  fill="#141c1a"
                  strokeOpacity=".48"
                />
                <rect
                  x="139"
                  y="60"
                  width="203"
                  height="158"
                  rx="14"
                  fill={"url(#" + id + "glass)"}
                  strokeOpacity=".55"
                />
              </g>
            ))}
            <g transform="translate(25 -9)">
              <path
                d="M163 86h94M163 97h130"
                strokeWidth="4"
                strokeLinecap="round"
                strokeOpacity=".8"
              />
              {[0, 1, 2].map((i) => (
                <g key={i} transform={"translate(0 " + i * 28 + ")"}>
                  <rect
                    x="159"
                    y="111"
                    width="160"
                    height="21"
                    rx="5"
                    strokeOpacity={i === 1 ? 1 : 0.36}
                    fill={tint}
                    fillOpacity={i === 1 ? 0.23 : 0.02}
                  />
                  <circle cx="172" cy="121.5" r="4" fill={i === 1 ? tint : "none"} />
                  <path d="M185 121.5h60" strokeWidth="2" opacity=".8" />
                  {i === 1 && <path d="m295 121 4 4 8-8" strokeWidth="2.5" />}
                </g>
              ))}
            </g>
          </g>
        ) : isAgent ? (
          <g>
            {[
              [-1, -1],
              [-1, 1],
              [1, -1],
              [1, 1],
            ].map(([dx, dy], i) => (
              <g key={i} transform={"translate(240 135) scale(" + dx + " " + dy + ")"}>
                <path d="M40 0C103 0 73 64 131 64" strokeOpacity=".74" strokeDasharray="3 4" />
                <rect
                  x="123"
                  y="44"
                  width="40"
                  height="40"
                  rx="11"
                  fill={"url(#" + id + "glass)"}
                />
                <circle cx="143" cy="64" r="4.25" fill={tint} />
              </g>
            ))}
            <g transform="translate(240 135)">
              <circle r="82" strokeOpacity=".3" strokeDasharray="3 6" />
              <circle r="95" strokeOpacity=".17" />
              {[0, 1, 2].map((n) => (
                <path
                  key={n}
                  transform={"translate(0 " + (n * 16 - 15) + ")"}
                  d="M0-49 57-18V18L0 49-57 18V-18Z"
                  fill={"url(#" + id + "glass)"}
                  strokeOpacity=".85"
                />
              ))}
              <path
                d="m-20 1 14 14L21-14"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#fff"
              />
            </g>
          </g>
        ) : (
          <g>
            {steps.map((step, i) => (
              <g key={step} transform={"translate(" + (94 + i * 146) + " 135)"}>
                {i < 2 && <path d="M51 0h44m-8-6 8 6-8 6" strokeDasharray="3 2" />}
                <circle r="49" fill={"url(#" + id + "glass)"} />
                <text x="0" y="-6" fontSize="13" fill={tint} stroke="none" textAnchor="middle">
                  0{i + 1}
                </text>
                <text x="0" y="16" fontSize="14" fill="white" stroke="none" textAnchor="middle">
                  {step}
                </text>
              </g>
            ))}
          </g>
        )}
      </g>
    </svg>
  );
}
