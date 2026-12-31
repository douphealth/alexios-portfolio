import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { hueOf, newestApps } from "@/data/network";
import { appTopics } from "@/data/portfolio";
import type { OpenLink } from "@/lib/openLink";
import { KindHead } from "./Kind";
import { ProjectPicture } from "./ProjectPicture";

const topics = appTopics.map((name) => ({
  name,
  apps: newestApps.filter((app) => app.topic === name),
}));

/** Every app at once, by topic: its picture, its name and what it is about. */
export function LatestWork({ link }: { link: OpenLink }) {
  return (
    <section id="latest" className="wrap kind-section" aria-labelledby="latest-title">
      <KindHead kind="apps" id="latest-title">
        <Link to="/projects" search={{ track: "apps" }} className="text-link">
          Larger pictures <ArrowRight size={16} />
        </Link>
      </KindHead>
      <div className="names">
        {topics.map(({ name, apps }) => (
          <section key={name} aria-label={name}>
            <h3>
              {name} <span>{apps.length}</span>
            </h3>
            <ul>
              {apps.map((app) => (
                <li key={app.id} style={{ "--hue": hueOf(app) } as CSSProperties}>
                  <a {...link(app)}>
                    <ProjectPicture item={app} decorative sizes="(max-width: 740px) 40vw, 300px" />
                    <b>{app.name}</b>
                    <span>{app.subject}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
