import { Fragment, useState } from "react";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { appsOnSite, hostOf, mainSites } from "@/data/portfolio";
import { KindHead } from "./Kind";

const topics = ["All websites", ...new Set(mainSites.map((site) => site.topic))];

export function WebsiteCollection() {
  const [topic, setTopic] = useState(topics[0]);
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState(mainSites[0]!.name);
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const sites = mainSites.filter((site) => {
    const text = [site.name, site.url, site.discipline, site.blurb, site.action.label]
      .join(" ")
      .toLowerCase();
    return (
      (topic === topics[0] || topic === site.topic) && words.every((word) => text.includes(word))
    );
  });
  const active = sites.find((site) => site.name === selection) ?? sites[0];

  return (
    <section id="websites" aria-labelledby="websites-title" className="wrap kind-section">
      <KindHead kind="websites" id="websites-title">
        <label className="collection-search">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search my websites</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a website or topic"
          />
        </label>
      </KindHead>
      <div className="collection-topics" role="group" aria-label="Website topics">
        {topics.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={topic === item}
            onClick={() => setTopic(item)}
          >
            {item}
          </button>
        ))}
        <span role="status">
          {sites.length} {sites.length === 1 ? "website" : "websites"}
        </span>
      </div>
      {active ? (
        <div className="collection-explorer">
          {sites.map((site) => {
            const companions = appsOnSite(site.url);
            return (
              <Fragment key={site.url}>
                <div className="collection-row" data-selected={active === site}>
                  <button
                    type="button"
                    aria-pressed={active === site}
                    aria-controls={active === site ? "website-preview" : undefined}
                    onClick={() => setSelection(site.name)}
                  >
                    <img
                      src={site.image}
                      alt=""
                      width={70}
                      height={48}
                      decoding="async"
                      loading="lazy"
                    />
                    <span>
                      <span className="sr-only">Preview </span>
                      <strong>{site.name}</strong>
                      <small>{site.discipline}</small>
                    </span>
                    {companions.length > 0 && (
                      <em>
                        {companions.length} {companions.length === 1 ? "app" : "apps"}
                      </em>
                    )}
                  </button>
                  <a
                    href={site.url}
                    aria-label={`Open ${site.name}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
                {active === site && (
                  <article
                    id="website-preview"
                    className="collection-preview"
                    style={{ gridRowEnd: `span ${sites.length}` }}
                    aria-label={`${site.name} preview`}
                  >
                    <div className="collection-sticky" key={site.url}>
                      <figure
                        className="collection-art"
                        data-illustrated={Boolean(site.illustration)}
                      >
                        <img
                          src={site.illustration?.medium ?? site.cover?.src ?? site.image}
                          srcSet={
                            site.illustration
                              ? `${site.illustration.medium} 600w, ${site.illustration.large} 1200w`
                              : undefined
                          }
                          sizes={
                            site.illustration
                              ? "(max-width: 680px) 90vw, (max-width: 1050px) 49vw, (max-width: 1400px) 51vw, 732px"
                              : undefined
                          }
                          alt={site.alt}
                          width={site.illustration ? 1200 : 530}
                          height={site.illustration ? 800 : 295}
                          decoding="async"
                          loading="lazy"
                        />
                        {site.illustration && (
                          <figcaption className="collection-art-label">Illustration</figcaption>
                        )}
                      </figure>
                      <div className="collection-preview-copy">
                        <h3>{site.name}</h3>
                        <p className="collection-host">{hostOf(site.url)}</p>
                        <p>{site.blurb}</p>

                        {companions.length > 0 && (
                          <div className="collection-companions">
                            <p className="companions-title">Apps on this website</p>
                            <div className="pills">
                              {companions.map((app) => (
                                <a key={app.url} href={app.url} target="_blank" rel="noreferrer">
                                  {app.name} <ArrowUpRight size={13} aria-hidden="true" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="collection-links">
                          <a
                            className="folio-primary"
                            href={site.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Visit website <ArrowUpRight size={16} />
                          </a>
                          <a
                            className="folio-text-link"
                            href={site.action.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {site.action.label} <ArrowRight size={15} />
                          </a>
                          {site.repo && (
                            <a
                              className="folio-text-link"
                              href={site.repo}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Code <ArrowUpRight size={15} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                )}
              </Fragment>
            );
          })}
        </div>
      ) : (
        <div className="collection-empty">
          <p>No websites match those filters.</p>
          <button
            type="button"
            className="folio-text-link"
            onClick={() => {
              setQuery("");
              setTopic(topics[0]);
            }}
          >
            Reset filters <X size={15} />
          </button>
        </div>
      )}
    </section>
  );
}
