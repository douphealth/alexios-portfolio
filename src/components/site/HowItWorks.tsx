import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { byName, counted, COUNTED_ON, journeys, programs, rules, runs } from "@/data/network";
import { MapLink, signs } from "./NetworkMap";

/** One question, followed from the article to the app to the program behind it. */
export function Logic() {
  const [index, setIndex] = useState(0);
  const journey = journeys[index]!;
  const site = byName(journey.site);
  const app = byName(journey.app);
  const program = programs.find((p) => p.name === journey.program)!;
  const Sign = signs[program.sign];
  return (
    <section id="logic" aria-labelledby="logic-title" className="logic-zone section-pad">
      <div className="wrap">
        <header className="map-head">
          <h2 id="logic-title">How one question becomes three things</h2>
          <p>
            An article gives every reader the same answer. When the answer depends on the person, I
            build an app. Then a program keeps both of them right.
          </p>
        </header>
        <div className="logic-tabs" role="group" aria-label="Choose a question to follow">
          {journeys.map((j, i) => (
            <button
              type="button"
              key={j.question}
              aria-pressed={i === index}
              aria-controls="logic-path"
              onClick={() => setIndex(i)}
            >
              {j.question}
            </button>
          ))}
        </div>
        <ol className="logic-path" id="logic-path" key={journey.question}>
          <li>
            <p className="logic-step">The website explains</p>
            <a href={site.url} target="_blank" rel="noreferrer" className="logic-pic">
              <img
                src={site.shot!.src}
                alt={site.shot!.alt}
                width={800}
                height={450}
                loading="lazy"
              />
            </a>
            <h3>{site.name}</h3>
            <p>{journey.siteText}</p>
          </li>
          <li>
            <p className="logic-step">The app answers this person</p>
            <a href={app.url} target="_blank" rel="noreferrer" className="logic-pic">
              <img
                src={app.shot!.src}
                alt={app.shot!.alt}
                width={800}
                height={450}
                loading="lazy"
              />
            </a>
            <h3>{app.name}</h3>
            <p>{journey.appText}</p>
          </li>
          <li>
            <p className="logic-step">The program keeps it right</p>
            <div className="logic-pic logic-checks">
              <Sign size={30} strokeWidth={1.5} aria-hidden="true" />
              <ul>
                {journey.checks.map((check) => (
                  <li key={check}>
                    <Check size={17} aria-hidden="true" />
                    {check}
                  </li>
                ))}
              </ul>
            </div>
            <h3>{program.name}</h3>
            <p>{program.decides}</p>
          </li>
        </ol>
        <div className="rules">
          <h3>Four rules I build by</h3>
          <ul>
            {rules.map((rule) => (
              <li key={rule.title}>
                <h4>{rule.title}</h4>
                <p>{rule.text}</p>
                <p className="rule-seen">
                  <span>See it in</span>
                  {rule.seen.map((name) => (
                    <MapLink key={name} name={name} />
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** What visitors can use, what a site gains, and what a client can ask for. */
export function Results() {
  return (
    <section id="results" aria-labelledby="results-title" className="wrap results section-pad">
      <header className="map-head">
        <h2 id="results-title">What it brings</h2>
        <p>
          Real things people can use today. I counted these on the live pages on {COUNTED_ON}, and
          each one opens so you can count it too.
        </p>
      </header>
      <ul className="counted">
        {counted.map((c) => {
          const item = byName(c.item);
          return (
            <li key={c.item}>
              <a href={item.url} target="_blank" rel="noreferrer">
                <b>{c.figure}</b>
                <span>{c.text}</span>
                <em>
                  {item.name} <ArrowUpRight size={15} />
                </em>
              </a>
            </li>
          );
        })}
      </ul>
      <div className="brings">
        <div>
          <h3>To a visitor</h3>
          <p>
            An answer about their own case in a few minutes, with its source. Most of the apps are
            free and need no account.
          </p>
        </div>
        <div>
          <h3>To a website</h3>
          <p>
            A reason to come back that a page of text can’t give, and an honest way to earn. Some
            apps offer a paid upgrade, and pages say when they earn from a product link.
          </p>
        </div>
        <div>
          <h3>To your project</h3>
          <p>
            The same three parts, made for you: a site that explains, an app that answers, or a
            program that takes over the checking you do by hand.
          </p>
          <a className="text-link" href="#contact">
            Tell me about it <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Programs() {
  return (
    <section id="programs" aria-labelledby="programs-title" className="programs-zone section-pad">
      <div className="wrap">
        <header className="map-head">
          <h2 id="programs-title">The part nobody sees</h2>
          <p>
            Checking eight websites by hand every day is too much for one person. These programs do
            it, and each has a safeguard so that nothing important happens without me.
          </p>
        </header>
        <ul className="program-list">
          {programs.map((p) => {
            const Sign = signs[p.sign];
            return (
              <li key={p.id}>
                <div className="program-name">
                  <Sign size={26} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.subject}</p>
                  </div>
                </div>
                <dl>
                  <div>
                    <dt>It watches</dt>
                    <dd>{p.watches}</dd>
                  </div>
                  <div>
                    <dt>It does</dt>
                    <dd>{p.decides}</dd>
                  </div>
                  <div className="program-stop">
                    <dt>The safeguard</dt>
                    <dd>{p.stops}</dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ul>
        <div className="runs">
          <h3>Where it all runs</h3>
          <ul>
            {runs.map((r) => (
              <li key={r.place}>
                <b>{r.place}</b>
                <p>{r.what}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
