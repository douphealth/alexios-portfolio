import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { WebsiteCollection } from "@/components/site/WebsiteCollection";
import { appsOnSite, mainSites } from "@/data/portfolio";
import { openLink } from "@/lib/openLink";

const link = openLink({}, () => undefined);
afterEach(cleanup);

describe("Website collection", () => {
  it("opens each website’s picture on focus, with its address, its action and its apps", () => {
    const { container } = render(<WebsiteCollection link={link} />);
    const slats = [...container.querySelectorAll(".slats a")];
    expect(new Set(mainSites.map((s) => s.url)).size).toBe(10);
    for (const site of mainSites) {
      const slat = slats.find((s) => s.textContent.startsWith(site.name))!;
      fireEvent.focus(slat);
      const about = within(container.querySelector<HTMLElement>(".slat-about")!);
      expect(about.getByRole("heading", { level: 3 })).toHaveTextContent(site.name);
      expect(about.getByRole("link", { name: "Visit website" })).toHaveAttribute("href", site.url);
      expect(about.getByRole("link", { name: site.action.label })).toHaveAttribute(
        "href",
        site.action.url,
      );
      for (const app of appsOnSite(site.url))
        expect(about.getByRole("link", { name: app.name })).toHaveAttribute("href", app.url);
    }
  });
});
