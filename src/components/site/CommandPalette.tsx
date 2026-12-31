import { useNavigate } from "@tanstack/react-router";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { caseStudies, mailto, GITHUB_URL } from "@/data/portfolio";
import { everything } from "@/data/network";
import { repos, repoUrl } from "@/data/inventory";
import { categories } from "@/lib/explore";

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
      <CommandInput placeholder="Search projects, code and pages…" />
      <CommandList>
        <CommandEmpty>Nothing matched.</CommandEmpty>
        <CommandGroup heading="Case studies">
          {caseStudies.map((c) => (
            <CommandItem
              key={c.slug}
              value={`case ${c.name}`}
              onSelect={() => go(() => navigate({ to: "/work/$slug", params: { slug: c.slug } }))}
            >
              {c.name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Pages & actions">
          {categories.map((c) => (
            <CommandItem
              key={c.type}
              onSelect={() => go(() => navigate({ to: "/projects", search: { type: c.type } }))}
            >
              All {c.count} {c.label.toLowerCase()}
            </CommandItem>
          ))}
          <CommandItem onSelect={() => go(() => navigate({ to: "/", hash: "services" }))}>
            What I can do for you
          </CommandItem>
          <CommandItem onSelect={() => go(() => navigate({ to: "/try", hash: "prompt-lab" }))}>
            Score a prompt
          </CommandItem>
          <CommandItem onSelect={() => go(() => navigate({ to: "/try", hash: "preflight" }))}>
            Check a URL
          </CommandItem>
          <CommandItem
            onSelect={() => go(() => window.open(GITHUB_URL, "_blank", "noopener,noreferrer"))}
          >
            Open GitHub
          </CommandItem>
          <CommandItem
            onSelect={() => go(() => (window.location.href = mailto("Website Growth Inquiry")))}
          >
            Email Alexios
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Websites, apps & programs">
          {everything.map((p) => (
            <CommandItem
              key={p.name}
              value={`project ${p.name} ${p.url ?? ""} ${p.subject} ${p.does}`}
              onSelect={() => go(() => navigate({ to: "/projects", search: { open: p.id } }))}
            >
              {p.name} <span className="ml-auto text-xs text-muted-foreground">{p.kind}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Public code">
          {repos.map((r) => (
            <CommandItem
              key={r.name}
              value={`code ${r.name} ${r.purpose}`}
              onSelect={() => go(() => window.open(repoUrl(r), "_blank", "noopener,noreferrer"))}
            >
              {r.name} <span className="ml-auto text-xs text-muted-foreground">{r.language}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
