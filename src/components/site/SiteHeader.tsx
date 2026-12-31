import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  AppWindow,
  ArrowUpRight,
  FolderGit2,
  Globe,
  Mail,
  Menu,
  Search,
  Workflow,
  X,
} from "lucide-react";
import { categories } from "@/lib/explore";
import { ThemeToggle } from "./ThemeToggle";
const CommandPalette = lazy(() =>
  import("./CommandPalette").then((m) => ({ default: m.CommandPalette })),
);

const icons = { website: Globe, app: AppWindow, program: Workflow, code: FolderGit2 };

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
            {categories.map((c) => (
              <Link key={c.type} to="/projects" search={{ type: c.type }}>
                {c.label} <small>{c.count}</small>
              </Link>
            ))}
            <Link to="/" hash="services" className="nav-services">
              Services
            </Link>
            <Link to="/" hash="work" className="menu-only">
              Case studies
            </Link>
            <Link to="/" hash="about" className="menu-only">
              How I work
            </Link>
            <Link to="/try" className="menu-only">
              Try two tools
            </Link>
            <a className="mobile-only" href="/#contact">
              Get in touch <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>
      <nav className="quick" aria-label="Categories">
        {categories.map((c) => {
          const Icon = icons[c.type];
          return (
            <Link key={c.type} to="/projects" search={{ type: c.type }}>
              <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
              {c.type === "code" ? "Repos" : c.label}
            </Link>
          );
        })}
        <Link to="/" hash="contact">
          <Mail size={21} strokeWidth={1.7} aria-hidden="true" />
          Contact
        </Link>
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
