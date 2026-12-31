import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import portrait from "@/assets/alexios-portrait.webp";
import { rules } from "@/data/network";
import { GITHUB_URL } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="about">
      <div className="wrap">
        <div className="about-me">
          <img src={portrait} width={148} height={148} alt="Alexios Papaioannou" loading="lazy" />
          <div>
            <h2 id="about-title">How I work</h2>
            <p>
              I do the whole job myself: the subject and the writing, the design, the app, where it
              runs, and the programs that check it afterwards. AI helps me build faster. What goes
              out is still my decision.
            </p>
            <div className="actions">
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="text-link">
                My GitHub <ArrowUpRight size={16} />
              </a>
              <Link to="/try" className="text-link">
                Try two small tools <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
        <ul className="about-rules">
          {rules.map((rule) => (
            <li key={rule.title}>
              <h3>{rule.title}</h3>
              <p>{rule.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
