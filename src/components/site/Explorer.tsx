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
import { ownRepos, REPOS_READ_ON, repoKinds, repoUrl, type Repo } from "@/data/inventory";
import { byId, byName, highlights, type NetworkItem } from "@/data/network";
import {
  categories,
  category,
  find,
  sortsOf,
  topicsOf,
  type Explore,
  type Sort,
  type Type,
} from "@/lib/explore";
import { shortDate } from "@/lib/dates";
import { openLink, type Change, type OpenLink } from "@/lib/openLink";
import { cn } from "@/lib/utils";
import { ProjectPanel } from "./ProjectPanel";
import { ProjectPicture } from "./ProjectPicture";

/** The home page shows a whole category up to this many, otherwise three full rows. */
const HOME_WHOLE = 10;
const HOME_CARDS = 9;
const HOME_ROWS = 8;

/**
 * One explorer for the home page and /projects. The choice lives in the address: `state` comes from
 * it and `change` writes it. On the home page the list is short and leads to the full page.
 */
export function Explorer({
  state,
  change,
  home = false,
}: {
  state: Explore;
  change: Change;
  home?: boolean;
}) {
  const { type } = state;
  const [words, setWords] = useState(state.q ?? "");
  const written = useRef(state.q ?? "");
  const input = useRef<HTMLInputElement>(null);
  const quick = useDeferredValue(words);
  const found = useMemo(
    () => find({ type, topic: state.topic, sort: state.sort, q: quick }),
    [type, state.topic, state.sort, quick],
  );
  const total =
    found.websites.length + found.apps.length + found.programs.length + found.code.length;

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

  const choose = (next: Type | undefined) => {
    change({ ...(next && { type: next }), ...(words.trim() && { q: words }) }, { keep: true });
  };
  const reset = () => {
    written.current = "";
    setWords("");
    change({}, { keep: true });
    input.current?.focus();
  };
  const link = openLink(state, change);

  const topics = topicsOf(type);
  const sorts = sortsOf(type);
  const searching = Boolean(quick.trim());
  const filtered = searching || Boolean(state.topic);
  const more = (of: Type, count: number, label: string) => (
    <p className="ex-more">
      <Link
        className="btn quiet"
        to="/projects"
        search={{ ...state, type: of, q: words.trim() ? words : undefined, open: undefined }}
      >
        See all {count} {label} <ArrowRight size={16} />
      </Link>
    </p>
  );

  return (
    <>
      <div className={cn("ex-bar", home && "ex-bar-home")}>
        <div className="wrap">
          <Tabs type={type} choose={choose} />
          <label className="ex-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search websites, apps, programs and code</span>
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
            <div className="ex-topics" role="group" aria-label={type === "code" ? "Kind" : "Topic"}>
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
            {type === "code" && !filtered ? (
              `${ownRepos.length} of my own, ${total - ownRepos.length} forks`
            ) : type || searching ? (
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

        {home && !type && !searching && (
          <>
            <Cards items={highlights} link={link} lead kinds />
            <p className="ex-more">
              <Link className="btn quiet" to="/projects">
                See everything on one page <ArrowRight size={16} />
              </Link>
            </p>
          </>
        )}

        {!home && !type && !searching && <Overview link={link} found={found} />}

        {(type ? type !== "code" : searching) && (
          <>
            {(
              [
                ["website", found.websites],
                ["app", found.apps],
                ["program", found.programs],
              ] as const
            ).map(([of, items]) => {
              if (!items.length) return null;
              const shown = home && items.length > HOME_WHOLE ? items.slice(0, HOME_CARDS) : items;
              return (
                <Part key={of} title={type ? undefined : category(of).label}>
                  <Cards items={shown} link={link} lead={!filtered && of !== "program"} />
                  {shown.length < items.length && more(of, items.length, category(of).label)}
                </Part>
              );
            })}
          </>
        )}

        {found.code.length > 0 && (type === "code" || searching) && (
          <Part title={type ? undefined : category("code").label}>
            {home ? (
              <>
                <RepoList list={found.code.slice(0, HOME_ROWS)} link={link} />
                {found.code.length > HOME_ROWS && more("code", found.code.length, "repositories")}
              </>
            ) : (
              <RepoGroups list={found.code} link={link} open={filtered} />
            )}
          </Part>
        )}
      </div>

      <ProjectPanel item={byId(state.open)} state={state} change={change} />
    </>
  );
}

function Tabs({
  type,
  choose,
}: {
  type: Type | undefined;
  choose: (next: Type | undefined) => void;
}) {
  const row = useRef<HTMLDivElement>(null);
  const all = [{ type: undefined, label: "Everything", count: 0 }, ...categories];
  const arrows = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const at = all.findIndex((tab) => tab.type === type);
    const next = (at + step + all.length) % all.length;
    choose(all[next]!.type);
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
  }, [type]);
  return (
    <div className="ex-tabs" role="group" aria-label="Category" ref={row} onKeyDown={arrows}>
      {all.map((tab) => (
        <button
          type="button"
          key={tab.label}
          aria-pressed={tab.type === type}
          onClick={() => choose(tab.type)}
        >
          {tab.label}
          {tab.count > 0 && <span>{tab.count}</span>}
        </button>
      ))}
    </div>
  );
}

function Part({ title, children }: { title: string | undefined; children: ReactNode }) {
  if (!title) return <>{children}</>;
  return (
    <section className="ex-part">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** /projects without a filter: a look at every category, each with a way to all of it. */
function Overview({ found, link }: { found: ReturnType<typeof find>; link: OpenLink }) {
  const head = (type: Type) => {
    const { label, count } = category(type);
    return (
      <div className="ex-part-head">
        <h2>
          <b>{count}</b> {label}
        </h2>
        <Link className="text-link" to="/projects" search={{ type }}>
          See all {count} <ArrowRight size={16} />
        </Link>
      </div>
    );
  };
  return (
    <>
      <section className="ex-part">
        {head("website")}
        <Cards items={found.websites.slice(0, 6)} link={link} />
      </section>
      <section className="ex-part">
        {head("app")}
        <Cards items={found.apps.slice(0, 9)} link={link} lead />
      </section>
      <section className="ex-part">
        {head("program")}
        <Cards items={found.programs} link={link} small />
      </section>
      <section className="ex-part">
        {head("code")}
        <RepoList list={found.code.slice(0, 8)} link={link} />
      </section>
    </>
  );
}

function Cards({
  items,
  link,
  lead = false,
  kinds = false,
  small = false,
}: {
  items: NetworkItem[];
  link: OpenLink;
  /** The first picture is twice as large. */
  lead?: boolean;
  /** Say which category each one belongs to. */
  kinds?: boolean;
  small?: boolean;
}) {
  return (
    <ul className={cn("cards", lead && "cards-lead", small && "cards-small")}>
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
            <span>{kinds ? `${item.kind} · ${item.subject}` : item.subject}</span>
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

function RepoGroups({ list, link, open }: { list: Repo[]; link: OpenLink; open: boolean }) {
  return (
    <>
      {repoKinds.map(({ kind, label, note }) => {
        const part = list.filter((repo) => repo.kind === kind);
        if (!part.length) return null;
        const rows = <RepoList list={part} link={link} />;
        if (kind === "live" || kind === "tool" || open)
          return (
            <section className="repo-group" key={kind}>
              <h3>
                {label} <span>{part.length}</span>
              </h3>
              <p>{note}</p>
              {rows}
            </section>
          );
        return (
          <details className="repo-group" key={kind}>
            <summary>
              <h3>
                {label} <span>{part.length}</span>
              </h3>
              <p>{note}</p>
            </summary>
            {rows}
          </details>
        );
      })}
      <p className="ex-note">
        Read from GitHub on {REPOS_READ_ON}. Some of my tools are private and are not listed.
      </p>
    </>
  );
}

function RepoList({ list, link }: { list: Repo[]; link: OpenLink }) {
  return (
    <ul className="repo-list">
      {list.map((repo) => {
        const item = repo.item ? byName(repo.item) : undefined;
        return (
          <li key={repo.name}>
            {item ? (
              <a className="repo-pic" {...link(item)} aria-label={`About ${item.name}`}>
                <ProjectPicture item={item} sizes="112px" decorative />
              </a>
            ) : (
              <span className="repo-pic repo-mark" aria-hidden="true">
                {repo.name.slice(0, 2)}
              </span>
            )}
            <div>
              <a href={repoUrl(repo)} target="_blank" rel="noreferrer">
                {repo.name} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <p>{repo.purpose}</p>
              <small>
                <i data-language={repo.language} aria-hidden="true" />
                {repo.language}, updated {shortDate(repo.updated)}
                {repo.archived && ", archived"}
              </small>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
