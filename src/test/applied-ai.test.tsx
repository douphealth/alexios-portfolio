import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CaseStudies } from "@/components/site/CaseStudies";
import { PromptLab } from "@/components/site/PromptLab";
import { caseStudies, promptSamples } from "@/data/portfolio";
import { scorePrompt, RUBRIC } from "@/lib/promptScore";
import { preflight } from "@/lib/preflight";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    params,
  }: {
    to: string;
    children: ReactNode;
    params?: { slug: string };
  }) => <a href={to.replace("$slug", params?.slug ?? "")}>{children}</a>,
}));

afterEach(cleanup);

describe("Applied AI portfolio", () => {
  it("leads from each case study to its own page, with the code behind it on record", () => {
    render(<CaseStudies />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Five projects");
    const rows = screen.getAllByRole("listitem");
    expect(rows).toHaveLength(caseStudies.length);
    expect(caseStudies).toHaveLength(5);
    for (const [i, row] of rows.entries()) {
      const study = caseStudies[i]!;
      const link = within(row).getByRole("link");
      expect(link).toHaveAttribute("href", "/work/" + study.slug);
      expect(link).toHaveTextContent(study.name);
      if (study.proof) expect(study.proof.url).toContain(study.repo + "/blob/");
    }
  });
  it("matches the scoring report and does not treat the substring in 'specific' as a condition", () => {
    expect(scorePrompt(promptSamples[0].text).overallScore).toBe(20);
    const condition = (prompt: string) =>
      scorePrompt(prompt)
        .dimensions.find((d) => d.key === "edgeCases")
        ?.checks?.find((c) => c.label.startsWith("Handles conditions"))?.passed;
    expect(condition("Be specific")).toBe(false);
    expect(condition("If a number is missing, ask.")).toBe(true);
    const scores = promptSamples.map((s) => scorePrompt(s.text).overallScore);
    expect(scores[0]).toBeLessThan(scores[1]!);
    expect(scores[1]).toBeLessThan(scores[2]!);
    expect(scorePrompt("   ").overallScore).toBe(0);
  });
  it("reconciles all eight scores and their individually disclosed rules", () => {
    for (const { text } of promptSamples) {
      const result = scorePrompt(text);
      expect(result).toEqual(scorePrompt(text));
      expect(result.dimensions).toHaveLength(8);
      for (const [i, d] of result.dimensions.entries()) {
        const score = d.checks!.reduce(
          (value, c) => value + (c.passed ? c.points : 0),
          RUBRIC[i]!.base,
        );
        expect(d.score).toBe(Math.min(100, Math.max(0, score)));
      }
    }
  });
  it("updates and clears the local report, with matched rules available to inspect", () => {
    render(<PromptLab />);
    const textarea = screen.getByRole("textbox");
    for (const sample of promptSamples) {
      fireEvent.click(screen.getByRole("button", { name: sample.label }));
      expect(textarea).toHaveValue(sample.text);
      expect(
        screen.getByText(String(scorePrompt(sample.text).overallScore), {
          selector: ".score-head p",
        }),
      ).toBeInTheDocument();
    }
    const dims = within(
      screen.getByRole("group", { name: "Inspect scoring dimensions" }),
    ).getAllByRole("button");
    expect(dims).toHaveLength(8);
    fireEvent.click(dims[0]!);
    fireEvent.click(screen.getByText("How the score adds up"));
    expect(screen.getByText(RUBRIC[0]!.checks[0]!.label)).toBeInTheDocument();
    fireEvent.change(textarea, { target: { value: "A new prompt" } });
    expect(
      screen.getByText(String(scorePrompt("A new prompt").overallScore), {
        selector: ".score-head p",
      }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(textarea).toHaveFocus();
    expect(textarea).toHaveValue("");
    expect(screen.getByRole("button", { name: "Clear" })).toBeDisabled();
    expect(screen.getByText("Enter a prompt to see its score.")).toBeInTheDocument();
  });
  it("does not copy credentials from the URL checker into a contact link", () => {
    expect(preflight("https://example:demo@example.com").url).toBeNull();
  });
});
