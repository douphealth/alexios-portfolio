import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Cpu,
  Database,
  KeyRound,
  SquareFunction,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { byName } from "@/data/network";
import { cloudflareParts, cloudflareSystems, type CloudflarePart } from "@/data/portfolio";
import { KindHead } from "./Kind";
import { ProjectPicture } from "./ProjectPicture";

export const partIcons: Record<CloudflarePart, LucideIcon> = {
  Worker: Cpu,
  "Pages Functions": SquareFunction,
  D1: Database,
  KV: KeyRound,
  "Durable Object": Box,
  Cron: Timer,
};

/** Which Cloudflare parts each project uses. A line joins the parts that work together. */
export function CloudflareSystems() {
  const [column, setColumn] = useState<CloudflarePart | null>(null);
  return (
    <section id="infrastructure" aria-labelledby="systems-title" className="wrap kind-section">
      {/* Old links to #lab still land here. */}
      <span id="lab" aria-hidden="true" />
      <KindHead kind="workers" id="systems-title" />
      <table className="parts" onPointerLeave={() => setColumn(null)}>
        <thead>
          <tr>
            <th scope="col">Project</th>
            {cloudflareParts.map(({ id, note }) => (
              <th
                scope="col"
                key={id}
                data-lit={column === id}
                onPointerEnter={() => setColumn(id)}
              >
                {id} <small>{note}</small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cloudflareSystems.map((s) => {
            const item = byName(s.name);
            const used = cloudflareParts.map(({ id }) => s.parts.includes(id));
            const [from, to] = [used.indexOf(true), used.lastIndexOf(true)];
            return (
              <tr key={s.name} data-dim={column ? !s.parts.includes(column) : undefined}>
                <th scope="row">
                  {item ? (
                    <ProjectPicture item={item} decorative sizes="150px" />
                  ) : (
                    <span className="shot parts-own" aria-hidden="true">
                      <img src="/ap-mark.svg" alt="" width={48} height={48} />
                    </span>
                  )}
                  <div>
                    <h3>{s.name}</h3>
                    <p className="parts-does">{s.does}</p>
                    <p>{s.detail}</p>
                    <div className="parts-links">
                      {s.live && (
                        <a href={s.live} target="_blank" rel="noreferrer">
                          Open <ArrowUpRight size={14} />
                        </a>
                      )}
                      <a href={s.repo} target="_blank" rel="noreferrer">
                        Code <ArrowUpRight size={14} />
                      </a>
                      {s.caseStudy && (
                        <Link to="/work/$slug" params={{ slug: s.caseStudy }}>
                          Case study <ArrowRight size={14} />
                        </Link>
                      )}
                    </div>
                  </div>
                </th>
                {cloudflareParts.map(({ id }, i) => {
                  const Icon = partIcons[id];
                  return (
                    <td
                      key={id}
                      data-used={used[i]}
                      data-wire={
                        from === to || i < from || i > to
                          ? undefined
                          : i === from
                            ? "start"
                            : i === to
                              ? "end"
                              : "through"
                      }
                      data-lit={column === id}
                    >
                      <i aria-hidden="true">{used[i] && <Icon size={19} strokeWidth={1.8} />}</i>
                      <span className="parts-name">{id}</span>
                      <span className="sr-only">{used[i] ? "used" : "not used"}</span>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
