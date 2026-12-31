import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  AppWindow,
  ArrowUpRight,
  Cpu,
  GitBranch,
  Globe,
  Menu,
  Search,
  Waypoints,
  X,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
const CommandPalette = lazy(() =>
  import("./CommandPalette").then((m) => ({ default: m.CommandPalette })),
);

const nav = [
  ["Map", "ecosystem"],
  ["Case studies", "work"],
  ["Websites", "websites"],
  ["Apps", "latest"],
  ["Cloudflare", "infrastructure"],
  ["Code", "code"],
  ["Services", "services"],
] as const;

/** The bar at the bottom of a phone. */
const quick = [
  ["Map", "ecosystem", Waypoints],
  ["Websites", "websites", Globe],
  ["Apps", "latest", AppWindow],
  ["Systems", "infrastructure", Cpu],
  ["Code", "code", GitBranch],
] as const;

/** The home page section now under the header, so the menu can show where you are. */
function useCurrentSection() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    setCurrent(null);
    if (path !== "/") return;
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          setCurrent((now) => (e.isIntersecting ? e.target.id : now === e.target.id ? null : now));
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );
    for (const [, hash] of nav) {
      const section = document.getElementById(hash);
      if (section) watch.observe(section);
    }
    return () => watch.disconnect();
  }, [path]);
  return { path, current };
}

export function SiteHeader() {
  const search = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { path, current } = useCurrentSection();
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setExpanded(false);
        setOpen((v) => !v);
      }
      if (e.key === "Escape" && expanded) {
        setExpanded(false);
        menu.current?.focus();
      }
    }
    function close() {
      setExpanded(false);
    }
    window.addEventListener("keydown", key);
    window.addEventListener("hashchange", close);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("hashchange", close);
    };
  }, [expanded]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header
        className="site-bar"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false);
        }}
      >
        <div className="wrap bar-inner">
          <Link
            to="/"
            className="brand"
            aria-label="Alexios Papaioannou — home"
            onClick={() => setExpanded(false)}
          >
            <img alt="" src="/ap-mark.svg" width={39} height={39} />
            <span>Alexios Papaioannou</span>
          </Link>
          <div className="bar-tools">
            <ThemeToggle />
            <button
              type="button"
              ref={search}
              aria-label="Search all projects"
              aria-haspopup="dialog"
              className="icon-btn"
              onClick={() => {
                setExpanded(false);
                setOpen(true);
              }}
            >
              <Search size={18} />
            </button>
            <a className="contact-btn" href="/#contact" onClick={() => setExpanded(false)}>
              Get in touch <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              className="icon-btn menu-toggle"
              ref={menu}
              aria-controls="primary-nav"
              aria-expanded={expanded}
              aria-label={expanded ? "Close menu" : "Open menu"}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          <nav
            id="primary-nav"
            aria-label="Primary"
            data-open={expanded}
            onClick={() => setExpanded(false)}
          >
            {nav.map(([title, hash]) => (
              <Link
                key={hash}
                to="/"
                hash={hash}
                activeOptions={{ includeHash: true }}
                data-here={current === hash}
              >
                {title}
              </Link>
            ))}
            <Link to="/projects" data-here={path === "/projects"}>
              All projects
            </Link>
            <a className="mobile-only" href="/#contact">
              Get in touch <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>
      <nav className="quick" aria-label="Kinds of project">
        {quick.map(([title, hash, Icon]) => (
          <Link
            key={hash}
            to="/"
            hash={hash}
            activeOptions={{ includeHash: true }}
            data-here={current === hash}
          >
            <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
            {title}
          </Link>
        ))}
      </nav>
      {open && (
        <Suspense
          fallback={
            <span role="status" className="sr-only">
              Opening search
            </span>
          }
        >
          <CommandPalette
            open={open}
            setOpen={(v) => {
              setOpen(v);
              if (!v) search.current?.focus();
            }}
          />
        </Suspense>
      )}
    </>
  );
}
