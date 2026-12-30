import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
const CommandPalette = lazy(() =>
  import("./CommandPalette").then((m) => ({ default: m.CommandPalette })),
);

const nav = [
  ["The map", "map"],
  ["How it works", "logic"],
  ["Programs", "programs"],
  ["Case studies", "work"],
  ["About", "about"],
] as const;

export function SiteHeader() {
  const search = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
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
              aria-label="Open command palette"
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
              <Link key={hash} to="/" hash={hash}>
                {title}
              </Link>
            ))}
            <Link to="/projects">All projects</Link>
            <a className="mobile-only" href="/#contact">
              Get in touch <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>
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
