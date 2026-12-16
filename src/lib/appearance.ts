export type ThemePreference = "day" | "night";
export const THEME_STORAGE_KEY = "alexios-portfolio:appearance";
export const DARK_QUERY = "(prefers-color-scheme: dark)";
export const THEME_COLORS = { day: "#f6f2e9", night: "#0a0b0d" } as const;
const changed = "portfolio:theme-change";

function isTheme(value: string | null | undefined): value is ThemePreference {
  return value === "day" || value === "night";
}

// Runs ahead of styles and hydration. CSS still follows the OS if JS/storage is unavailable.
export const BOOT_THEME = `(()=>{try{const t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="day"||t==="night")document.documentElement.dataset["theme"]=t}catch{}const d=document.documentElement.dataset["theme"]|| (matchMedia(${JSON.stringify(DARK_QUERY)}).matches?"night":"day");document.getElementById("browser-theme")?.setAttribute("content",${JSON.stringify(THEME_COLORS)}[d])})()`;

export function preferredTheme(): ThemePreference | null {
  const value = document.documentElement.dataset["theme"];
  return isTheme(value) ? value : null;
}

function readStoredTheme(): ThemePreference | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

export function actualTheme(): ThemePreference {
  return preferredTheme() ?? (window.matchMedia(DARK_QUERY).matches ? "night" : "day");
}

function updateDocument(theme: ThemePreference | null) {
  if (theme) document.documentElement.dataset["theme"] = theme;
  else delete document.documentElement.dataset["theme"];

  document.getElementById("browser-theme")?.setAttribute("content", THEME_COLORS[actualTheme()]);
}

export function setTheme(theme: ThemePreference | null) {
  updateDocument(theme);
  try {
    if (theme) window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    else window.localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    // The selected theme still works for the open page.
  }
  window.dispatchEvent(new Event(changed));
}

export function subscribeToTheme(onChange: () => void) {
  const query = window.matchMedia(DARK_QUERY);
  const onSystem = () => {
    updateDocument(preferredTheme());
    onChange();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY || event.key === null) {
      updateDocument(readStoredTheme());
      onChange();
    }
  };
  query.addEventListener("change", onSystem);
  window.addEventListener("storage", onStorage);
  window.addEventListener(changed, onChange);
  return () => {
    query.removeEventListener("change", onSystem);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(changed, onChange);
  };
}
