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
      <CommandInput placeholder="Search case studies, projects, actions…" />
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
          <CommandItem onSelect={() => go(() => navigate({ to: "/", hash: "prompt-lab" }))}>
            Try the PromptGrade prompt lab
          </CommandItem>
          <CommandItem onSelect={() => go(() => navigate({ to: "/", hash: "map" }))}>
            See everything on one map
          </CommandItem>
          <CommandItem onSelect={() => go(() => navigate({ to: "/", hash: "logic" }))}>
            How a question becomes a website, an app and a program
          </CommandItem>
          <CommandItem onSelect={() => go(() => navigate({ to: "/", hash: "programs" }))}>
            The programs behind the websites
          </CommandItem>
          <CommandItem onSelect={() => go(() => navigate({ to: "/projects" }))}>
            All projects, with pictures
          </CommandItem>
          <CommandItem onSelect={() => go(() => navigate({ to: "/", hash: "preflight" }))}>
            Run a URL preflight checklist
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
        <CommandGroup heading="Websites & apps">
          {everything
            .filter((p) => p.url)
            .map((p) => (
              <CommandItem
                key={p.name}
                value={`project ${p.name} ${p.url} ${p.subject} ${p.does}`}
                onSelect={() => go(() => window.open(p.url, "_blank", "noopener,noreferrer"))}
              >
                {p.name} <span className="ml-auto text-xs text-muted-foreground">{p.kind}</span>
              </CommandItem>
            ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
