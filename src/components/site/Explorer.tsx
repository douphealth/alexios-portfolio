import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { REPOS_READ_ON } from "@/data/inventory";
import { kindOf, kinds, type KindId } from "@/data/kinds";
import { byId, byName, type NetworkItem } from "@/data/network";
import type { CloudflareSystem } from "@/data/portfolio";
import { find, sortsOf, topicsOf, type Explore, type Found, type Sort } from "@/lib/explore";
import { openLink, type Change, type OpenLink } from "@/lib/openLink";
import { cn } from "@/lib/utils";
import { partIcons } from "./CloudflareSystems";
import { BuildList, RepoList } from "./CodeLists";
import { ProjectPicture } from "./ProjectPicture";

/** How many of each kind the page shows before a kind is chosen. */
const FEW: Record<KindId, number> = { websites: 6, apps: 9, workers: 7, github: 9, pages: 9 };

/** The list on /projects. The choice lives in the address: `state` comes from it, `change` writes it. */
export function Explorer({ state, change }: { state: Explore; change: Change }) {
  const { track } = state;
  const [words, setWords] = useState(state.q ?? "");
  const written = useRef(state.q ?? "");
  const input = useRef<HTMLInputElement>(null);
  const quick = useDeferredValue(words);
  const found = useMemo(
    () => find({ track, topic: state.topic, sort: state.sort, q: quick }),
    [track, state.topic, state.sort, quick],
  );
  const total = kinds.reduce((sum, { id }) => sum + found[id].length, 0);

  // Back and forward change the words in the field.
  useEffect(() => {
    if ((state.q ?? "") === written.current) return;
    written.current = state.q ?? "";
    setWords(written.current);
  }, [state.q]);

  // The address follows the field a moment later, without a new step in the history.
  useEffect(() => {
    if (words === written.current) return;
    const timer = setTimeout(() => {
      written.current = words;
      change({ ...state, q: words.trim() ? words : undefined }, { keep: true });
    }, 250);
    return () => clearTimeout(timer);
  }, [words, state, change]);

  // A slash moves to the search field from anywhere on the page.
  useEffect(() => {
    const key = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) return;
      event.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const choose = (next: KindId | undefined) =>
    change({ ...(next && { track: next }), ...(words.trim() && { q: words }) }, { keep: true });
  const reset = () => {
    written.current = "";
    setWords("");
    change({}, { keep: true });
    input.current?.focus();
  };
  const link = openLink(state, change);
  const topics = topicsOf(track);
  const sorts = sortsOf(track);
  const searching = Boolean(quick.trim());

  return (
    <>
      <div className="ex-bar">
        <div className="wrap">
          <Tabs track={track} choose={choose} />
          <label className="ex-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search every project</span>
            <input
              ref={input}
              type="search"
              value={words}
              maxLength={80}
              onChange={(event) => setWords(event.target.value)}
              placeholder="Search: solar, plants, quiz…"
              enterKeyHint="search"
            />
            {words ? (
              <button
                type="button"
                aria-label="Clear the search"
                onClick={() => {
                  setWords("");
                  input.current?.focus();
                }}
              >
                <X size={16} />
              </button>
            ) : (
              <kbd aria-hidden="true">/</kbd>
            )}
          </label>
        </div>
      </div>

      <div className="wrap ex-body">
        <div className="ex-tools">
          {topics.length > 0 && (
            <div className="chips" role="group" aria-label="Topic">
              {topics.map((topic) => (
                <button
                  type="button"
                  key={topic.value}
                  aria-pressed={state.topic === topic.value}
                  onClick={() =>
                    change(
                      { ...state, topic: state.topic === topic.value ? undefined : topic.value },
                      { keep: true },
                    )
                  }
                >
                  {topic.label} <span>{topic.count}</span>
                </button>
              ))}
            </div>
          )}
          <p className="ex-count" role="status">
            {track || searching ? (
              `${total} ${total === 1 ? "result" : "results"}`
            ) : (
              <span className="sr-only">Everything</span>
            )}
          </p>
          {sorts.length > 0 && (
            <label className="ex-sort">
              <span>Order</span>
              <select
                value={state.sort ?? ""}
                onChange={(event) =>
                  change(
                    { ...state, sort: (event.target.value || undefined) as Sort | undefined },
                    { keep: true },
                  )
                }
              >
                {sorts.map((sort) => (
                  <option key={sort.label} value={sort.value ?? ""}>
                    {sort.label}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {total === 0 && (
          <div className="ex-empty">
            <p>Nothing here matches “{quick.trim()}”.</p>
            <button type="button" className="btn quiet" onClick={reset}>
              Show everything
            </button>
          </div>
        )}

        {kinds.map(({ id, label }) => {
          const size = found[id].length;
          if (!size) return null;
          const few = !track && !searching;
          return (
            <Part
              key={id}
              title={track ? undefined : label}
              count={size}
              more={few && size > FEW[id] ? id : undefined}
            >
              <Things
                id={id}
                found={found}
                limit={few ? FEW[id] : Infinity}
                link={link}
                lead={!searching && !state.topic}
              />
            </Part>
          );
        })}
        {(track === "github" || track === "pages") && (
          <p className="ex-note">
            Read on {REPOS_READ_ON}. Private and internal tools are not listed.
          </p>
        )}
      </div>
    </>
  );
}

function Things({
  id,
  found,
  limit,
  link,
  lead,
}: {
  id: KindId;
  found: Found;
  limit: number;
  link: OpenLink;
  lead: boolean;
}) {
  if (id === "github") return <RepoList list={found.github.slice(0, limit)} />;
  if (id === "pages") return <BuildList list={found.pages.slice(0, limit)} />;
  if (id === "workers") return <Systems list={found.workers.slice(0, limit)} />;
  return <Cards items={found[id].slice(0, limit)} link={link} lead={lead} />;
}

function Tabs({
  track,
  choose,
}: {
  track: KindId | undefined;
  choose: (next: KindId | undefined) => void;
}) {
  const row = useRef<HTMLDivElement>(null);
  const all = [{ id: undefined, label: "Everything", count: 0 }, ...kinds];
  const arrows = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const at = all.findIndex((tab) => tab.id === track);
    const next = (at + step + all.length) % all.length;
    choose(all[next]!.id);
    row.current?.querySelectorAll("button")[next]?.focus();
  };
  // On a phone the chosen tab may be outside the row. Only the row moves, never the page.
  // It waits a frame, because the router puts back old scroll positions first.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const box = row.current;
      const chosen = box?.querySelector<HTMLElement>("[aria-pressed=true]");
      if (box && chosen)
        box.scrollLeft = chosen.offsetLeft - (box.clientWidth - chosen.offsetWidth) / 2;
    });
    return () => cancelAnimationFrame(frame);
  }, [track]);
  return (
    <div className="ex-tabs" role="group" aria-label="Kind of project" ref={row} onKeyDown={arrows}>
      {all.map((tab) => (
        <button
          type="button"
          key={tab.label}
          aria-pressed={tab.id === track}
          onClick={() => choose(tab.id)}
        >
          {tab.label}
          {tab.count > 0 && <span>{tab.count}</span>}
        </button>
      ))}
    </div>
  );
}

function Part({
  title,
  count,
  more,
  children,
}: {
  title: string | undefined;
  count: number;
  more: KindId | undefined;
  children: ReactNode;
}) {
  if (!title) return <>{children}</>;
  return (
    <section className="ex-part">
      <div className="ex-part-head">
        <h2>
          {title} <span>{count}</span>
        </h2>
        {more && (
          <Link className="text-link" to="/projects" search={{ track: more }}>
            See all {kindOf(more).count} <ArrowRight size={16} />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Cards({
  items,
  link,
  lead = false,
}: {
  items: NetworkItem[];
  link: OpenLink;
  /** The first picture is twice as large. */
  lead?: boolean;
}) {
  return (
    <ul className={cn("cards", lead && items.length > 5 && "cards-lead")}>
      {items.map((item, i) => (
        <li key={item.id}>
          <a className="card-open" {...link(item)}>
            <ProjectPicture
              item={item}
              decorative
              sizes={
                lead && i === 0
                  ? "(max-width: 740px) 90vw, 60vw"
                  : "(max-width: 740px) 44vw, (max-width: 1100px) 45vw, 30vw"
              }
            />
            <b>{item.name}</b>
            <span>{item.subject}</span>
            {lead && i === 0 && <p>{item.does}</p>}
          </a>
          {item.url && (
            <a
              className="card-go"
              href={item.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${item.name} in a new tab`}
            >
              <ArrowUpRight size={18} />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function Systems({ list }: { list: CloudflareSystem[] }) {
  return (
    <ul className="system-list">
      {list.map((system) => {
        const item = byId(byName(system.name)?.id);
        return (
          <li key={system.name}>
            {item ? (
              <ProjectPicture item={item} decorative sizes="180px" />
            ) : (
              <span className="shot parts-own" aria-hidden="true">
                <img src="/ap-mark.svg" alt="" width={48} height={48} />
              </span>
            )}
            <div>
              <h3>{system.name}</h3>
              <p>{system.detail}</p>
              <p className="system-parts">
                {system.parts.map((part) => {
                  const Icon = partIcons[part];
                  return (
                    <span key={part}>
                      <Icon size={16} aria-hidden="true" /> {part}
                    </span>
                  );
                })}
              </p>
              <div className="parts-links">
                {system.live && (
                  <a href={system.live} target="_blank" rel="noreferrer">
                    Open <ArrowUpRight size={14} />
                  </a>
                )}
                <a href={system.repo} target="_blank" rel="noreferrer">
                  Code <ArrowUpRight size={14} />
                </a>
                {system.caseStudy && (
                  <Link to="/work/$slug" params={{ slug: system.caseStudy }}>
                    Case study <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
