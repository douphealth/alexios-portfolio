import { useId } from "react";
import { promptSamples } from "@/data/portfolio";
import { scorePrompt } from "@/lib/promptScore";
const demoScore = scorePrompt(promptSamples[2].text).overallScore;

/** Original project illustrations. Only the sample rubric value is computed; no live metrics. */
export function CaseArt({ slug, steps }: { slug: string; steps: [string, string, string] }) {
  const id = useId().replace(/:/g, "");
  const isPrompt = slug === "promptgrade",
    isQuiz = slug === "quizforge-ai",
    isAgent = slug === "openclaw-skills-hub",
    isIndex = slug === "index-engine",
    isFood = slug === "foodscan";
  const tint = isPrompt
    ? "#ff8b53"
    : isQuiz
      ? "#7eddbc"
      : isAgent
        ? "#baa3ff"
        : isIndex
          ? "#7db8ff"
          : isFood
            ? "#c5e66b"
            : "#ff995d";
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
        ) : isIndex ? (
          <g>
            {Array.from({ length: 44 }, (_, i) => {
              const [x, y] = [38 + (i % 11) * 37, 34 + Math.floor(i / 11) * 53];
              const lost = [3, 15, 18, 28, 31, 42].includes(i);
              return (
                <g key={i} transform={`translate(${x} ${y})`} opacity={lost ? 0.75 : 0.5}>
                  <rect
                    width="28"
                    height="38"
                    rx="4"
                    fill={tint}
                    fillOpacity={lost ? 0 : 0.2}
                    strokeOpacity={lost ? 0.9 : 0.4}
                    strokeDasharray={lost ? "3 3" : undefined}
                  />
                  {!lost && <path d="M6 10h16M6 17h11M6 24h14" strokeWidth="2" opacity=".6" />}
                </g>
              );
            })}
            <path d="m303 182 46 44" strokeWidth="13" strokeLinecap="round" stroke="#16263a" />
            <path d="m303 182 46 44" strokeWidth="9" strokeLinecap="round" />
            <circle cx="262" cy="140" r="59" fill="#0f1824" strokeWidth="5" />
            <circle cx="262" cy="140" r="59" fill={"url(#" + id + "glass)"} stroke="none" />
            <rect x="238" y="106" width="48" height="66" rx="7" fill={tint} fillOpacity=".95" />
            <path
              d="M273 128a14 14 0 1 0 3 13m-2-20v9h-9"
              stroke="#0f1824"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ) : isFood ? (
          <g>
            <rect
              x="52"
              y="58"
              width="164"
              height="154"
              rx="16"
              fill="#151a10"
              strokeOpacity=".5"
            />
            {[3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2].map((w, i, all) => (
              <rect
                key={i}
                x={74 + all.slice(0, i).reduce((sum, n) => sum + n * 2 + 4, 0)}
                y="80"
                width={w * 2}
                height="110"
                fill="#eef4dc"
                stroke="none"
              />
            ))}
            <path d="M36 135h196" strokeWidth="3" />
            <path d="M36 135h196" strokeWidth="16" opacity=".2" />
            <path d="M242 135h26m-7-7 7 7-7 7" strokeWidth="2.5" strokeLinecap="round" />
            {["A", "B", "C", "D", "E"].map((letter, i) => (
              <g key={letter} transform={`translate(${i === 1 ? 282 : 288} ${36 + i * 40})`}>
                <rect
                  y={i === 1 ? -6 : 0}
                  width={i === 1 ? 160 : 118 - i * 14}
                  height={i === 1 ? 46 : 34}
                  rx="9"
                  fill={tint}
                  fillOpacity={i === 1 ? 1 : 0.16}
                  strokeOpacity={i === 1 ? 1 : 0.4}
                />
                <text
                  x="16"
                  y={i === 1 ? 26 : 23}
                  fontSize={i === 1 ? 27 : 17}
                  fontWeight="700"
                  fill={i === 1 ? "#151a10" : tint}
                  stroke="none"
                >
                  {letter}
                </text>
              </g>
            ))}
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
