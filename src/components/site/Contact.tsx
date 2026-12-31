import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, mailto } from "@/data/portfolio";
import { useEnquiry } from "@/lib/enquiry";

export function Contact() {
  return (
    <section id="contact" className="wrap contact-area" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">
          What would you
          <br />
          like to <em>build?</em>
        </h2>
        <p>Tell me about the task, where it gets stuck and what a good result would look like.</p>
        <a className="text-link" href={mailto("Project enquiry")}>
          {CONTACT_EMAIL} <ArrowUpRight size={16} />
        </a>
      </div>
      <div>
        <Intake />
        <p className="draft-hint">
          Opens your email app so you can review the message before sending.
        </p>
      </div>
    </section>
  );
}

function Intake() {
  const [url, setUrl] = useState("");
  const [problem, setProblem] = useState("");
  const [email, setEmail] = useState("");
  const [checklist, setChecklist] = useState("");
  const draft = useEnquiry();
  useEffect(() => {
    if (draft.url) setUrl(draft.url);
    if (draft.checklist) setChecklist(draft.checklist);
    if (draft.problem) setProblem(draft.problem);
  }, [draft]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Website: ${url}\nMain bottleneck: ${problem}\nReply to: ${email}${checklist ? `\n\nPreflight checklist:\n${checklist}` : ""}`;
    window.location.href = mailto(`Project enquiry — ${url || "website"}`, body);
  };
  const field =
    "w-full rounded-2xl border border-border bg-card px-5 py-3.5 placeholder:text-muted-foreground focus:border-foreground focus:outline-none";
  return (
    <form onSubmit={submit} className="grid gap-4 text-left">
      <div className="grid gap-3 sm:grid-cols-2">
        <label>
          <span className="mb-1.5 block text-[0.95rem] text-muted-foreground">
            Your website (optional)
          </span>
          <input
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setChecklist("");
            }}
            placeholder="example.com"
            inputMode="url"
            className={field}
          />
        </label>
        <label>
          <span className="mb-1.5 block text-[0.95rem] text-muted-foreground">Your email</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={field}
          />
        </label>
      </div>
      <label>
        <span className="mb-1.5 block text-[0.95rem] text-muted-foreground">
          What do you want to achieve?
        </span>
        <textarea
          required
          rows={3}
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="I want to build a tool that…"
          className={field}
        />
      </label>
      {checklist && <p className="text-sm text-accent">✓ Preflight checklist attached</p>}
      <button className="btn hot mt-2">
        Open email draft <ArrowUpRight className="size-4" />
      </button>
    </form>
  );
}
