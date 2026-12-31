import { UseDeviceTheme } from "./ThemeToggle";
import { Link } from "@tanstack/react-router";
import { GITHUB_URL } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="endbar">
      <div className="wrap">
        <Link className="brand" to="/">
          <img src="/ap-mark.svg" width="36" height="36" alt="" />
          Alexios Papaioannou
        </Link>
        <nav aria-label="Footer">
          <Link to="/projects">All projects</Link>
          <Link to="/" hash="services">
            Services
          </Link>
          <Link to="/" hash="work">
            Case studies
          </Link>
          <Link to="/try">Try two tools</Link>
          <a target="_blank" rel="noreferrer" href={GITHUB_URL}>
            GitHub ↗
          </a>
          <UseDeviceTheme />
        </nav>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
