import type { ReactNode } from "react";
import { AppWindow, Cloud, Cpu, GitBranch, Globe } from "lucide-react";
import { kindOf, type KindId } from "@/data/kinds";

const icons = { websites: Globe, apps: AppWindow, workers: Cpu, pages: Cloud, github: GitBranch };

export function KindIcon({ kind, size = 18 }: { kind: KindId; size?: number }) {
  const Icon = icons[kind];
  return (
    <span className="kind-icon" data-kind={kind} aria-hidden="true">
      <Icon size={size} />
    </span>
  );
}

/** The heading of a project section: the kind’s icon and color, its name, its count and one line. */
export function KindHead({
  kind,
  id,
  title,
  children,
}: {
  kind: KindId;
  id: string;
  title?: string;
  children?: ReactNode;
}) {
  const { label, count, blurb } = kindOf(kind);
  return (
    <header className="kind-head">
      <KindIcon kind={kind} size={24} />
      <div className="kind-head-text">
        <h2 id={id}>
          {title ?? label} {!title && <span className="kind-count">{count}</span>}
        </h2>
        <p>{blurb}</p>
      </div>
      {children && <div className="kind-head-side">{children}</div>}
    </header>
  );
}
