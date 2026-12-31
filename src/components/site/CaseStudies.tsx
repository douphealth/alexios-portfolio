import { Link } from "@tanstack/react-router";
import { byName } from "@/data/network";
import { caseStudies } from "@/data/portfolio";
import { ProjectPicture } from "./ProjectPicture";

export function CaseStudies() {
  return (
    <section id="work" className="wrap cases" aria-labelledby="work-title">
      <h2 id="work-title">Five projects, up close</h2>
      <ul>
        {caseStudies.map((study) => (
          <li key={study.slug}>
            <Link to="/work/$slug" params={{ slug: study.slug }}>
              <ProjectPicture
                item={byName(study.name)}
                decorative
                sizes="(max-width: 740px) 34vw, (max-width: 1100px) 30vw, 250px"
              />
              <div>
                <h3>{study.name}</h3>
                <p>{study.built}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
