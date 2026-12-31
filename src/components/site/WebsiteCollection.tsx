import { useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { allSites, hueOf } from "@/data/network";
import { appsOnSite, hostOf, mainSites } from "@/data/portfolio";
import type { OpenLink } from "@/lib/openLink";
import { KindHead } from "./Kind";
import { ProjectPicture } from "./ProjectPicture";

const records = allSites.map((item) => ({
  item,
  site: mainSites.find((site) => site.name === item.name)!,
}));

/** Ten pictures side by side. The one under the pointer or the keyboard opens to its full width. */
export function WebsiteCollection({ link }: { link: OpenLink }) {
  const [at, setAt] = useState(0);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { item, site } = records[at]!;
  const apps = appsOnSite(site.url);

  return (
    <section id="websites" aria-labelledby="websites-title" className="kind-section">
      <div className="wrap">
        <KindHead kind="websites" id="websites-title" />
      </div>
      <ul className="slats">
        {records.map(({ item: each, site: record }, i) => (
          <li key={each.id} data-open={i === at} style={{ "--hue": hueOf(each) } as CSSProperties}>
            <a
              {...link(each)}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                clearTimeout(wait.current);
                wait.current = setTimeout(() => setAt(i), 70);
              }}
              onPointerLeave={() => clearTimeout(wait.current)}
              onFocus={() => setAt(i)}
            >
              <ProjectPicture
                item={each}
                decorative
                sizes="(max-width: 740px) 82vw, (max-width: 1100px) 60vw, 720px"
              />
              <b>{each.name}</b>
              <span>{record.discipline}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="wrap slat-about" key={item.id}>
        <div>
          <h3>{site.name}</h3>
          <p>{hostOf(site.url)}</p>
        </div>
        <p>{site.blurb}</p>
        <div>
          <div className="actions">
            <a className="btn hot" href={site.url} target="_blank" rel="noreferrer">
              Visit website <ArrowUpRight size={16} />
            </a>
            <a className="text-link" href={site.action.url} target="_blank" rel="noreferrer">
              {site.action.label} <ArrowRight size={15} />
            </a>
          </div>
          {apps.length > 0 && (
            <p>
              Apps on it:{" "}
              {apps.map((app, i) => (
                <span key={app.url}>
                  {i > 0 && ", "}
                  <a className="inline-link" href={app.url} target="_blank" rel="noreferrer">
                    {app.name}
                  </a>
                </span>
              ))}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
