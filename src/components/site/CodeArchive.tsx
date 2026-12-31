import { useDeferredValue, useState, type CSSProperties } from "react";
import { ChevronDown, Search } from "lucide-react";
import { builds, repoKinds, repos, repoUrl, REPOS_READ_ON, type RepoKind } from "@/data/inventory";
import { kindOf } from "@/data/kinds";
import { shortDate } from "@/lib/dates";
import { find } from "@/lib/explore";
import { BuildList, RepoList } from "./CodeLists";
import { KindHead } from "./Kind";

const SHORT = 12;
const names = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const order = repoKinds.map((k) => k.kind);

/** One column for each month from the first repository to the newest, empty months included. */
const months = (() => {
  const starts = repos.map((repo) => repo.created.slice(0, 7)).sort();
  const list: { id: string; repos: typeof repos }[] = [];
  let [year, month] = starts[0]!.split("-").map(Number) as [number, number];
  for (let id = starts[0]!; id <= starts.at(-1)!;) {
    list.push({
      id,
      repos: repos
        .filter((repo) => repo.created.startsWith(id))
        .sort(
          (a, b) =>
            order.indexOf(a.kind) - order.indexOf(b.kind) || a.created.localeCompare(b.created),
        ),
    });
    [year, month] = month === 12 ? [year + 1, 1] : [year, month + 1];
    id = `${year}-${String(month).padStart(2, "0")}`;
  }
  return list;
})();
const nameOf = (id: string) => `${names[Number(id.slice(5)) - 1]}`;
const years = [...new Set(months.map((m) => m.id.slice(0, 4)))].join("–");

export function CodeArchive() {
  const [at, setAt] = useState<(typeof repos)[number] | null>(null);
  const [kind, setKind] = useState<RepoKind | null>(null);
  const [words, setWords] = useState("");
  const [all, setAll] = useState(false);
  const q = useDeferredValue(words);
  const found = find({ track: "github", topic: kind ?? undefined, q }).github;
  const shown = all || kind || q.trim() ? found : found.slice(0, SHORT);
  const lit = kind || q.trim() ? new Set(found) : null;

  return (
    <section id="code" aria-labelledby="code-title" className="kind-section code-zone">
      <div className="wrap">
        <KindHead kind="github" id="code-title" />
        {/* The blocks are a shortcut for a mouse. The list below holds the same repositories. */}
        <div className="skyline" aria-hidden="true" onPointerLeave={() => setAt(null)}>
          <p className="skyline-now">
            {at ? (
              <>
                <b>{at.name}</b> {at.purpose} <span>Started {shortDate(at.created)}</span>
              </>
            ) : (
              <>
                <b>{years}</b> Point at a block to read what it is. Click it to open the code.
              </>
            )}
          </p>
          <div className="skyline-months">
            {months.map((month, i) => (
              <div key={month.id} style={{ "--i": i } as CSSProperties}>
                <div>
                  {month.repos.map((repo) => (
                    <a
                      key={repoUrl(repo)}
                      href={repoUrl(repo)}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                      data-repo={repo.kind}
                      data-at={at === repo}
                      data-off={lit ? !lit.has(repo) : undefined}
                      onPointerEnter={() => setAt(repo)}
                    />
                  ))}
                </div>
                <small>
                  {nameOf(month.id)} <b>{month.repos.length || ""}</b>
                </small>
              </div>
            ))}
          </div>
        </div>

        <div className="code-tools">
          <div className="chips" role="group" aria-label="Kind of repository">
            {repoKinds.map((k) => (
              <button
                type="button"
                key={k.kind}
                data-repo={k.kind}
                aria-pressed={kind === k.kind}
                onClick={() => setKind(kind === k.kind ? null : k.kind)}
              >
                <i aria-hidden="true" />
                {k.label} <span>{repos.filter((repo) => repo.kind === k.kind).length}</span>
              </button>
            ))}
          </div>
          <label className="ex-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search the repositories</span>
            <input
              type="search"
              value={words}
              maxLength={80}
              onChange={(event) => setWords(event.target.value)}
              placeholder="Search: quiz, links, shoes…"
            />
          </label>
        </div>
        {shown.length > 0 ? (
          <div data-few={shown.length < found.length}>
            <RepoList list={shown} at={at} point={setAt} />
          </div>
        ) : (
          <p className="ex-empty">No repository matches “{q.trim()}”.</p>
        )}
        <div className="code-foot">
          {shown.length < found.length ? (
            <button type="button" className="btn quiet" onClick={() => setAll(true)}>
              Show all {found.length} repositories <ChevronDown size={17} />
            </button>
          ) : (
            <span />
          )}
          <p>Read from GitHub on {REPOS_READ_ON}. Private and internal tools are not listed.</p>
        </div>

        <details id="builds" className="builds">
          <summary>
            <h3>
              {kindOf("pages").label} <span>{builds.length}</span>
            </h3>
            <p>{kindOf("pages").blurb}</p>
            <ChevronDown size={24} aria-hidden="true" />
          </summary>
          <BuildList list={builds} />
        </details>
      </div>
    </section>
  );
}
