import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cloudflareParts, cloudflareSystems } from "@/data/portfolio";
import { KindHead } from "./Kind";

/** Which Cloudflare parts each project uses, as a table that can be read by row or by column. */
export function CloudflareSystems() {
  return (
    <section id="infrastructure" aria-labelledby="systems-title" className="wrap kind-section">
      {/* Old links to #lab still land here. */}
      <span id="lab" aria-hidden="true" />
      <KindHead kind="workers" id="systems-title" />
      <table className="parts">
        <thead>
          <tr>
            <th scope="col">Project</th>
            {cloudflareParts.map(({ id, note }) => (
              <th scope="col" key={id}>
                {id} <small>{note}</small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cloudflareSystems.map((s) => (
            <tr key={s.name}>
              <th scope="row">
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
              </th>
              {cloudflareParts.map(({ id }) => {
                const used = s.parts.includes(id);
                return (
                  <td key={id} data-used={used}>
                    <i aria-hidden="true" />
                    <span className="parts-name">{id}</span>
                    <span className="sr-only">{used ? "used" : "not used"}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
