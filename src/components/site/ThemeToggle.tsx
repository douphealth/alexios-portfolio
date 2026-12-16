import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { actualTheme, preferredTheme, setTheme, subscribeToTheme } from "@/lib/appearance";

const serverTheme = () => null;

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, actualTheme, serverTheme);
  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      aria-label="Day mode"
      aria-pressed={theme === "day"}
      title={theme === "day" ? "Switch to night mode" : "Switch to day mode"}
      disabled={theme === null}
      onClick={() => setTheme(actualTheme() === "day" ? "night" : "day")}
    >
      <Sun className="turn-day" size={18} aria-hidden="true" />
      <Moon className="turn-night" size={18} aria-hidden="true" />
    </button>
  );
}

export function UseDeviceTheme() {
  const preference = useSyncExternalStore(subscribeToTheme, preferredTheme, serverTheme);
  return (
    <button
      type="button"
      className="device-theme"
      aria-pressed={preference === null}
      onClick={() => setTheme(null)}
    >
      Use device theme
    </button>
  );
}
