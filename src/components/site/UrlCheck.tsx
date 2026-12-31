import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, X } from "lucide-react";
import { addToEnquiry } from "@/lib/enquiry";
import { preflight, type Check as PCheck } from "@/lib/preflight";
import { cn } from "@/lib/utils";

/** Checks the structure of an address in the browser. Nothing is fetched. */
export function UrlCheck() {
  const [val, setVal] = useState("");
  const [res, setRes] = useState<{
    checks: PCheck[];
    href?: string | undefined;
    error?: string | undefined;
  } | null>(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = preflight(val);
    setRes({ checks: r.checks, href: r.url?.href, error: r.error });
  };
  const passed = res?.checks.filter((c) => c.ok).length ?? 0;
  return (
    <section id="preflight" className="preflight-zone">
      <div className="wrap grid gap-10 lg:grid-cols-2">
        <div>
          <h2>Check a URL</h2>
          <p className="mt-8 max-w-lg text-lg opacity-80">
            Check a URL’s structure for common search issues. This tool doesn’t fetch the page or
            check whether Google indexed it.
          </p>
          <form onSubmit={submit} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="pf-url" className="sr-only">
              Your website URL
            </label>
            <input
              id="pf-url"
              value={val}
              maxLength={1024}
              onChange={(e) => {
                setVal(e.target.value);
                setRes(null);
              }}
              placeholder="example.com/your-page"
              className="min-w-0 flex-1 rounded-full border border-input bg-transparent px-6 py-3.5 placeholder:text-muted-foreground focus:border-sun focus:outline-none"
              inputMode="url"
              autoComplete="url"
            />
            <button className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-foreground transition hover:opacity-85">
              Create checklist <ArrowUpRight className="size-4" />
            </button>
          </form>
          <p className="mt-4 text-sm opacity-80">Runs locally. Only share a public URL.</p>
        </div>
        <div
          className="min-h-[15rem] rounded-2xl border border-border bg-card p-6"
          aria-live="polite"
        >
          {!res && (
            <div className="flex h-full flex-col items-center justify-center text-center opacity-60">
              <p className="font-display text-3xl italic">Your checklist appears here.</p>
              <p className="mt-3 text-sm">8 structural checks · instant</p>
            </div>
          )}
          {res?.error && <p className="text-sun">{res.error}</p>}
          {res && !res.error && (
            <div className="animate-rise">
              <div className="flex items-baseline justify-between gap-4 border-b border-primary-foreground/20 pb-4">
                <p className="truncate font-mono text-sm opacity-80">{res.href}</p>
                <p className="font-display text-4xl">
                  {passed}
                  <span className="text-xl opacity-60">/{res.checks.length}</span>
                </p>
              </div>
              <ul className="mt-4 space-y-3">
                {res.checks.map((c) => (
                  <li key={c.label} className="flex gap-3">
                    <span
                      className={cn(
                        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                        c.ok ? "bg-secondary text-foreground" : "bg-accent text-accent-foreground",
                      )}
                    >
                      {c.ok ? <Check className="size-3" /> : <X className="size-3" />}
                    </span>
                    <div>
                      <p className="font-medium">{c.label}</p>
                      <p className="text-sm opacity-70">{c.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                to="/"
                hash="contact"
                onClick={() =>
                  addToEnquiry({
                    url: res.href,
                    checklist: res.checks.map((c) => `${c.ok ? "✓" : "✗"} ${c.label}`).join("\n"),
                  })
                }
                className="mt-6 inline-flex items-center gap-2 font-medium text-sun link-underline"
              >
                Add this URL and checklist to my enquiry <ArrowUpRight className="size-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
