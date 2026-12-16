import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeToggle, UseDeviceTheme } from "@/components/site/ThemeToggle";
import { actualTheme, BOOT_THEME, THEME_STORAGE_KEY } from "@/lib/appearance";

let dark = false;
let media: EventTarget;

beforeEach(() => {
  dark = false;
  media = new EventTarget();
  vi.stubGlobal("matchMedia", () =>
    Object.assign(media, {
      get matches() {
        return dark;
      },
    }),
  );
  document.head.innerHTML = '<meta id="browser-theme" name="theme-color" content="#f6f2e9">';
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.localStorage.clear();
  delete document.documentElement.dataset["theme"];
  document.getElementById("browser-theme")?.remove();
});

const browserColor = () => document.getElementById("browser-theme")?.getAttribute("content");

describe("Day/night appearance", () => {
  it("uses the saved setting before hydration, or the OS if no setting is saved", () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "night");
    window.eval(BOOT_THEME);
    expect(document.documentElement.dataset["theme"]).toBe("night");
    expect(browserColor()).toBe("#0a0b0d");
    window.localStorage.setItem(THEME_STORAGE_KEY, "invalid");
    delete document.documentElement.dataset["theme"];
    window.eval(BOOT_THEME);
    expect(actualTheme()).toBe("day");
    expect(browserColor()).toBe("#f6f2e9");
  });
  it("toggles, saves, stays stable when the device changes and returns to device mode", () => {
    render(
      <>
        <ThemeToggle />
        <UseDeviceTheme />
      </>,
    );
    const toggle = screen.getByRole("button", { name: "Day mode" });
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(document.documentElement.dataset["theme"]).toBe("night");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("night");
    expect(browserColor()).toBe("#0a0b0d");
    dark = true;
    act(() => {
      media.dispatchEvent(new Event("change"));
    });
    expect(document.documentElement.dataset["theme"]).toBe("night");
    fireEvent.click(screen.getByRole("button", { name: "Use device theme" }));
    expect(document.documentElement.dataset["theme"]).toBeUndefined();
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    dark = false;
    act(() => {
      media.dispatchEvent(new Event("change"));
    });
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(browserColor()).toBe("#f6f2e9");
  });
});
