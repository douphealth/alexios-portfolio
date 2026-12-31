import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { PromptLab } from "./AiShowcase";
import { UrlCheck } from "./UrlCheck";

const tools = [
  { hash: "prompt-lab", label: "Score a prompt", View: PromptLab },
  { hash: "preflight", label: "Check a web address", View: UrlCheck },
] as const;

/** Two of my tools, working on this page. Links to #prompt-lab and #preflight open the right one. */
export function TryTools() {
  const [at, setAt] = useState<(typeof tools)[number]["hash"]>("prompt-lab");
  const hash = useLocation({ select: (location) => location.hash });
  useEffect(() => {
    const asked = tools.find((tool) => tool.hash === hash);
    if (asked) setAt(asked.hash);
  }, [hash]);
  const { View } = tools.find((tool) => tool.hash === at)!;
  return (
    <section id="try" className="lab-area" aria-labelledby="try-title">
      <span id="prompt-lab" aria-hidden="true" />
      <span id="preflight" aria-hidden="true" />
      <div className="wrap">
        <div className="section-lead">
          <div>
            <h2 id="try-title">Try two of my tools here</h2>
            <p>Both run in your browser. What you type stays on your screen.</p>
          </div>
          <div className="segmented" role="group" aria-label="Choose a tool">
            {tools.map((tool) => (
              <button
                type="button"
                key={tool.hash}
                aria-pressed={tool.hash === at}
                onClick={() => setAt(tool.hash)}
              >
                {tool.label}
              </button>
            ))}
          </div>
        </div>
        <View />
      </div>
    </section>
  );
}
