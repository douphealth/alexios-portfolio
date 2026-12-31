import { ArrowUpRight } from "lucide-react";
import { repoUrl, type Build, type Repo } from "@/data/inventory";
import { hostOf } from "@/data/portfolio";
import { shortDate } from "@/lib/dates";

/** Repositories as rows: the name on GitHub, what the code is for, the language and the dates. */
export function RepoList({
  list,
  at,
  point,
}: {
  list: Repo[];
  /** The repository that is lit in the picture above the list. */
  at?: Repo | null;
  point?: (repo: Repo | null) => void;
}) {
  return (
    <ul className="repo-list" onPointerLeave={() => point?.(null)}>
      {list.map((repo) => (
        <li
          key={repoUrl(repo)}
          data-repo={repo.kind}
          data-at={at ? at === repo : undefined}
          onPointerEnter={() => point?.(repo)}
        >
          <a href={repoUrl(repo)} target="_blank" rel="noreferrer">
            <i aria-hidden="true" />
            <span>{repo.name}</span> <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <p>{repo.purpose}</p>
          <small>
            {repo.language}, updated {shortDate(repo.updated)}
            {repo.archived && ", archived"}
          </small>
        </li>
      ))}
    </ul>
  );
}

export function BuildList({ list }: { list: Build[] }) {
  return (
    <ul className="repo-list build-list">
      {list.map((build) => (
        <li key={build.url} data-build={build.kind}>
          <a href={build.url} target="_blank" rel="noreferrer">
            <i aria-hidden="true" />
            <span>{hostOf(build.url).replace(/\.pages\.dev$/, "")}</span>{" "}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <p>{build.purpose}</p>
        </li>
      ))}
    </ul>
  );
}
