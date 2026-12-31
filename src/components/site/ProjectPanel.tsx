import { useEffect, useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import {
  allApps,
  counted,
  COUNTED_ON,
  families,
  homeOf,
  programs,
  type NetworkItem,
} from "@/data/network";
import { addToEnquiry } from "@/lib/enquiry";
import { neighbours, type Explore } from "@/lib/explore";
import type { Change } from "@/lib/openLink";
import { asProgram } from "@/lib/signs";
import { ProjectPicture } from "./ProjectPicture";

/** What belongs with a project: the site it was made for, its apps, or others on the same topic. */
function related(item: NetworkItem): { title: string; items: NetworkItem[] }[] {
  const program = asProgram(item);
  if (program)
    return program.sites ? [{ title: "Looks after", items: families.map((f) => f.site) }] : [];
  const family = families.find((f) => f.site === item);
  if (family)
    return [
      { title: "Apps made for it", items: family.apps },
      { title: "Looked after by", items: programs.filter((p) => p.sites) },
    ];
  const home = homeOf(item);
  const beside = allApps.filter((app) => app !== item && app.topic === item.topic);
  return [
    ...(home ? [{ title: "Made for", items: [home] }] : []),
    ...(beside.length
      ? [{ title: "On the same topic", items: beside.slice(0, home ? 3 : 4) }]
      : []),
  ];
}

export function ProjectPanel({
  item,
  state,
  change,
}: {
  item: NetworkItem | undefined;
  state: Explore;
  change: Change;
}) {
  const box = useRef<HTMLDivElement>(null);
  /** True when the visitor leaves for the contact form, so that focus does not jump back. */
  const leaving = useRef(false);
  /** Where the visitor was before the panel opened. */
  const opener = useRef<Element | null>(null);
  const [previous, next] = item ? neighbours(state) : [];
  const show = (to: NetworkItem | undefined) =>
    to && change({ ...state, open: to.id }, { keep: true });

  useEffect(() => {
    if (item) leaving.current = false;
    box.current?.scrollTo({ top: 0 });
  }, [item]);

  if (!item) return <Dialog.Root open={false} />;
  const program = asProgram(item);
  const fact = counted.find((c) => c.item === item.name);
  const facts = program
    ? [
        ["Watches", program.watches],
        ["Decides", program.decides],
        ["Stops at", program.stops],
      ]
    : [
        ["For", item.who],
        ["Does", item.does],
        ["Gives", item.gives],
      ];

  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) change({ ...state, open: undefined }, { keep: true });
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="panel-shade" />
        <Dialog.Content
          className="panel"
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            // The panel itself, so that reading starts at the top and Tab goes to "Open".
            event.preventDefault();
            opener.current = document.activeElement;
            (event.currentTarget as HTMLElement | null)?.focus({ preventScroll: true });
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (!leaving.current && opener.current instanceof HTMLElement)
              opener.current.focus({ preventScroll: true });
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") show(previous);
            if (event.key === "ArrowRight") show(next);
          }}
        >
          <div className="panel-scroll" ref={box}>
            <ProjectPicture item={item} sizes="(max-width: 740px) 100vw, 640px" eager />
            <div className="panel-text">
              <p className="panel-kind">
                {item.kind}
                {!program && <>, {item.subject.toLowerCase()}</>}
              </p>
              <Dialog.Title>{item.name}</Dialog.Title>
              {(item.url || item.repo || item.caseStudy) && (
                <div className="actions">
                  {item.url && (
                    <a className="btn hot" href={item.url} target="_blank" rel="noreferrer">
                      Open {item.name} <ArrowUpRight size={17} />
                    </a>
                  )}
                  {item.caseStudy && (
                    <Link className="btn quiet" to="/work/$slug" params={{ slug: item.caseStudy }}>
                      How I built it <ArrowRight size={16} />
                    </Link>
                  )}
                  {item.repo && (
                    <a className="btn quiet" href={item.repo} target="_blank" rel="noreferrer">
                      <Github size={17} /> Code
                    </a>
                  )}
                </div>
              )}
              {fact && (
                <p className="panel-fact">
                  <b>{fact.figure}</b>
                  <span>
                    {fact.text} <small>Counted on {COUNTED_ON}</small>
                  </span>
                </p>
              )}
              <dl>
                {[...facts, ["Built with", item.built]].map(([term, text]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              {related(item).map((group) => (
                <section key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((near) => (
                      <li key={near.id}>
                        <button type="button" onClick={() => show(near)}>
                          <ProjectPicture item={near} sizes="160px" decorative />
                          {near.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
              <Link
                className="panel-ask"
                to="/"
                hash="contact"
                onClick={() => {
                  leaving.current = true;
                  addToEnquiry({ problem: `I’d like something like ${item.name}: ` });
                }}
              >
                I need something like this <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="panel-nav">
            <button
              type="button"
              className="icon-btn"
              aria-label={previous ? `Previous: ${previous.name}` : "Previous"}
              disabled={!previous}
              onClick={() => show(previous)}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={next ? `Next: ${next.name}` : "Next"}
              disabled={!next}
              onClick={() => show(next)}
            >
              <ArrowRight size={18} />
            </button>
            <Dialog.Close className="icon-btn" aria-label="Close">
              <X size={20} />
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
