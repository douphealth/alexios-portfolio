import { useState, type ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { Explorer } from "@/components/site/Explorer";
import { ownRepos, repos } from "@/data/inventory";
import { allApps, allSites, everything, highlights, newestApps, programs } from "@/data/network";
import {
  categories,
  find,
  hrefOf,
  neighbours,
  readExplore,
  sortsOf,
  topicsOf,
  type Explore,
} from "@/lib/explore";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    params,
    search,
    hash,
    ...rest
  }: {
    to: string;
    children: ReactNode;
    params?: { slug: string };
    search?: Record<string, string | undefined>;
    hash?: string;
  }) => {
    const query = new URLSearchParams(
      Object.entries(search ?? {}).flatMap(([key, value]) => (value ? [[key, value]] : [])),
    ).toString();
    const href = to.replace("$slug", params?.slug ?? "");
    return (
      <a href={href + (query && "?" + query) + (hash ? "#" + hash : "")} {...rest}>
        {children}
      </a>
    );
  },
}));

beforeAll(() => {
  Element.prototype.scrollTo = vi.fn() as typeof Element.prototype.scrollTo;
});
beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

let now: Explore = {};
function Page({ start = {}, home = false }: { start?: Explore; home?: boolean }) {
  const [state, setState] = useState(start);
  now = state;
  return <Explorer state={state} change={setState} home={home} />;
}
const cards = () => document.querySelectorAll(".cards > li").length;
const tab = (name: string) =>
  within(screen.getByRole("group", { name: "Category" })).getByRole("button", {
    name: new RegExp("^" + name),
  });
const type = (text: string) => {
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: text } });
  act(() => void vi.advanceTimersByTime(300));
};

describe("Finding a project", () => {
  it("shows every item of a category, and every topic with the number it promises", () => {
    render(<Page />);
    for (const [name, list] of [
      ["Websites", allSites],
      ["Apps", allApps],
      ["Programs", programs],
    ] as const) {
      fireEvent.click(tab(name));
      expect(tab(name)).toHaveAttribute("aria-pressed", "true");
      expect(cards()).toBe(list.length);
      for (const topic of topicsOf(now.type)) {
        const button = [...document.querySelectorAll(".ex-topics button")].find(
          (b) => b.textContent === `${topic.label} ${topic.count}`,
        )!;
        fireEvent.click(button);
        expect(cards()).toBe(topic.count);
        expect(now.topic).toBe(topic.value);
        fireEvent.click(button);
        expect(now.topic).toBeUndefined();
      }
    }
    fireEvent.click(tab("Repositories"));
    expect(document.querySelectorAll(".repo-list > li")).toHaveLength(repos.length);
    expect(screen.getByRole("status")).toHaveTextContent(
      `${ownRepos.length} of my own, ${repos.length - ownRepos.length} forks`,
    );
  }, 20_000);

  it("searches every category at once, writes the words in the address and recovers from no result", () => {
    render(<Page home />);
    expect(cards()).toBe(highlights.length);
    type("solar");
    expect(now.q).toBe("solar");
    expect(document.querySelector(".cards b")).toHaveTextContent("SolarPayback");
    expect(document.querySelector(".repo-list")).toHaveTextContent("solar-payback");
    type("zzzz");
    expect(cards()).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Show everything" }));
    expect(now).toEqual({});
    expect(cards()).toBe(highlights.length);
    expect(screen.getByRole("searchbox")).toHaveFocus();
  });

  it("keeps the words when the category changes, and moves between tabs with the arrow keys", () => {
    render(<Page />);
    type("plant");
    fireEvent.click(tab("Apps"));
    expect(now).toEqual({ type: "app", q: "plant" });
    fireEvent.keyDown(tab("Apps"), { key: "ArrowRight" });
    expect(now.type).toBe("program");
    expect(tab("Programs")).toHaveFocus();
    fireEvent.keyDown(document.body, { key: "/" });
    expect(screen.getByRole("searchbox")).toHaveFocus();
  });

  it("puts a category in alphabetical order, and code in order of language", () => {
    render(<Page start={{ type: "app" }} />);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "az" } });
    const names = [...document.querySelectorAll(".cards b")].map((b) => b.textContent!);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "en")));
    const languages = find({ type: "code", sort: "language" }).code.map((r) => r.language);
    expect(languages).toEqual([...languages].sort((a, b) => a.localeCompare(b)));
    const dates = find({ type: "code", topic: "live" }).code.map((r) => r.updated);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(sortsOf("program")).toEqual([]);
  });

  it("opens the details over the page, walks to the next project and closes again", () => {
    render(<Page start={{ type: "website" }} />);
    fireEvent.click(document.querySelector(".card-open")!);
    expect(screen.getByRole("dialog")).toHaveAccessibleName(allSites[0]!.name);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
    expect(screen.getByRole("dialog")).toHaveAccessibleName(allSites[1]!.name);
    expect(now).toEqual({ type: "website", open: allSites[1]!.id });
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(now.type).toBe("website");
  });
});

describe("The address of a view", () => {
  it("reads back what it writes, and ignores what it does not know", () => {
    const view: Explore = { type: "app", topic: topicsOf("app")[1]!.value, q: "run", sort: "az" };
    const query = Object.fromEntries(new URLSearchParams(hrefOf(view).split("?")[1]));
    expect(readExplore(query)).toEqual(view);
    expect(readExplore({ type: "secret", topic: "x", q: " ", sort: "up", open: "nobody" })).toEqual(
      {},
    );
    expect(readExplore({ q: 101 })).toEqual({ q: "101" });
    for (const { id } of everything) expect(readExplore({ open: id })).toEqual({ open: id });
    expect(hrefOf({})).toBe("/projects");
  });

  it("counts the same in the tabs as in the lists", () => {
    const found = find({});
    expect(categories.map((c) => c.count)).toEqual([
      found.websites.length,
      found.apps.length,
      found.programs.length,
      found.code.filter((r) => r.kind !== "fork").length,
    ]);
  });

  it("finds the neighbours of a project in the list on screen, and goes round at the ends", () => {
    const last = newestApps.at(-1)!;
    const [previous, next] = neighbours({ type: "app", open: last.id });
    expect(previous).toBe(newestApps.at(-2));
    expect(next).toBe(newestApps[0]);
    expect(neighbours({ q: "zzzz", open: last.id })[1]).toBe(programs[0]);
  });
});
