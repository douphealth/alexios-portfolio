import { useNavigate } from "@tanstack/react-router";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { kinds } from "@/data/kinds";
import { repos, repoUrl } from "@/data/inventory";
import { KindIcon } from "./Kind";
import {
  caseStudies,
  cloudflareSystems,
  mainSites,
  recentProjects,
  mailto,
  GITHUB_URL,
} from "@/data/portfolio";

export function CommandPalette({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (o: boolean) => void;
}) {
  const navigate = useNavigate();
  const go = (fn: () => void) => {
    setOpen(false);
    fn();
  };
  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search every project…" />
      <CommandList>
        <CommandEmpty>Nothing matched.</CommandEmpty>
        <CommandGroup heading="Go to">
          <CommandItem onSelect={() => go(() => navigate({ to: "/", hash: "ecosystem" }))}>
            Project map
          </CommandItem>
          {kinds.map((k) => (
            <CommandItem
              key={k.id}
              value={`go to ${k.label}`}
              onSelect={() => go(() => navigate({ to: "/projects", search: { track: k.id } }))}
            >
              <KindIcon kind={k.id} size={14} /> {k.label}
              <span className="ml-auto text-xs text-muted-foreground">{k.count}</span>
            </CommandItem>
          ))}
          <CommandItem onSelect={() => go(() => navigate({ to: "/", hash: "prompt-lab" }))}>
            Try the prompt lab
          </CommandItem>
          <CommandItem onSelect={() => go(() => navigate({ to: "/", hash: "preflight" }))}>
            Check a URL
          </CommandItem>
          <CommandItem
            onSelect={() => go(() => window.open(GITHUB_URL, "_blank", "noopener,noreferrer"))}
          >
            Open GitHub profile
          </CommandItem>
          <CommandItem
            onSelect={() => go(() => (window.location.href = mailto("Project enquiry")))}
          >
            Email Alexios
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Case studies">
          {caseStudies.map((c) => (
            <CommandItem
              key={c.slug}
              value={`case study ${c.name} ${c.kicker}`}
              onSelect={() => go(() => navigate({ to: "/work/$slug", params: { slug: c.slug } }))}
            >
              {c.name}
              <span className="ml-auto text-xs text-muted-foreground">{c.kicker}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Websites">
          {mainSites.map((s) => (
            <CommandItem
              key={s.url}
              value={`website ${s.name} ${s.url} ${s.discipline} ${s.blurb}`}
              onSelect={() => go(() => window.open(s.url, "_blank", "noopener,noreferrer"))}
            >
              {s.name}
              <span className="ml-auto text-xs text-muted-foreground">{s.discipline}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Apps and tools">
          {recentProjects.map((p) => (
            <CommandItem
              key={p.url ?? p.name}
              value={`app tool ${p.name} ${p.url ?? ""} ${p.discipline ?? ""} ${p.blurb}`}
              onSelect={() =>
                go(() => p.url && window.open(p.url, "_blank", "noopener,noreferrer"))
              }
            >
              {p.name}
              <span className="ml-auto text-xs text-muted-foreground">
                {p.discipline ?? p.category}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Cloudflare systems">
          {cloudflareSystems.map((s) => (
            <CommandItem
              key={s.name}
              value={`cloudflare ${s.name} ${s.does} ${s.parts.join(" ")}`}
              onSelect={() => go(() => window.open(s.repo, "_blank", "noopener,noreferrer"))}
            >
              {s.name}
              <span className="ml-auto text-xs text-muted-foreground">{s.parts.join(", ")}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Repositories">
          {repos.map((r) => (
            <CommandItem
              key={repoUrl(r)}
              value={`repository ${repoUrl(r)} ${r.purpose}`}
              onSelect={() => go(() => window.open(repoUrl(r), "_blank", "noopener,noreferrer"))}
            >
              {r.name}
              <span className="ml-auto text-xs text-muted-foreground">{r.language}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
