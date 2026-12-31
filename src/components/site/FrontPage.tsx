import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import portrait from "@/assets/alexios-portrait.webp";
import { repoUrl, repos } from "@/data/inventory";
import { allSites, frontApps, programs, type NetworkItem } from "@/data/network";
import { shortDate } from "@/lib/dates";
import { categories, category, topicsOf, type Type } from "@/lib/explore";
import type { OpenLink } from "@/lib/openLink";
import { signOf } from "@/lib/signs";
import { ProjectPicture } from "./ProjectPicture";

const appTopics = topicsOf("app");
const latestCode = [...repos]
  .filter((repo) => repo.kind === "live")
  .sort((a, b) => b.updated.localeCompare(a.updated))
  .slice(0, 6);

const pairs = appTopics.map((topic) => ({
  ...topic,
  apps: frontApps.filter((app) => app.topic === topic.label),
}));

/** The first screen is the index of the whole work: four categories, each with real projects. */
export function FrontPage({ link }: { link: OpenLink }) {
  return (
    <section className="front" aria-labelledby="front-title">
      <div className="wrap">
        <div className="front-top">
          <h1 id="front-title">
            One person made <em>all of this.</em>
          </h1>
          <div className="front-say">
            <img src={portrait} width="60" height="60" alt="" />
            <p>
              <b>I’m Alexios Papaioannou.</b> I publish websites, build the apps that answer what an
              article can’t, and write the programs that keep them working.
            </p>
            <div className="actions">
              <a href="#services" className="btn hot">
                What I can do for you
              </a>
              <a href="#explore" className="btn quiet">
                Look around <ArrowDown size={16} />
              </a>
            </div>
          </div>
        </div>

        <ul className="tally" aria-label="Everything, by category">
          {categories.map((c) => (
            <li key={c.type}>
              <Link to="/projects" search={{ type: c.type }}>
                <b>{c.count}</b> {c.type === "code" ? "Repos" : c.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="index">
          <div className="index-part">
            <Head type="website" />
            <ul className="index-pics">
              {allSites.map((site) => (
                <li key={site.id}>
                  <Pic item={site} link={link} />
                </li>
              ))}
            </ul>
          </div>

          <div className="index-part index-apps">
            <Head type="app" />
            <ul className="index-topics">
              {pairs.map((topic) => (
                <li key={topic.value}>
                  <Link to="/projects" search={{ type: "app", topic: topic.value }}>
                    {topic.label} <span>{topic.count}</span>
                  </Link>
                  {topic.apps.map((app) => (
                    <Pic key={app.id} item={app} link={link} />
                  ))}
                </li>
              ))}
            </ul>
          </div>

          <div className="index-part index-rest">
            <div>
              <Head type="program" />
              <ul className="index-lines">
                {programs.map((program) => {
                  const Sign = signOf(program);
                  return (
                    <li key={program.id}>
                      <a {...link(program)}>
                        <Sign size={20} strokeWidth={1.6} aria-hidden="true" />
                        <b>{program.name}</b>
                        <span>{program.subject}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <Head type="code" />
              <ul className="index-lines index-code">
                {latestCode.map((repo) => (
                  <li key={repo.name}>
                    <a href={repoUrl(repo)} target="_blank" rel="noreferrer">
                      <b>{repo.name}</b>
                      <time dateTime={repo.updated}>{shortDate(repo.updated)}</time>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Head({ type }: { type: Type }) {
  const { count, label } = category(type);
  return (
    <h2 className="index-head">
      <Link to="/projects" search={{ type }}>
        <b>{count}</b> {label} <ArrowRight size={20} aria-hidden="true" />
      </Link>
    </h2>
  );
}

function Pic({ item, link }: { item: NetworkItem; link: OpenLink }) {
  return (
    <a className="index-pic" {...link(item)}>
      <ProjectPicture
        item={item}
        sizes="(max-width: 740px) 62vw, (max-width: 1100px) 24vw, 200px"
        eager
        decorative
      />
      <span>{item.name}</span>
    </a>
  );
}
