import { useSyncExternalStore } from "react";

/** What a visitor carries from another part of the site to the contact form. Kept in memory only. */
export type Draft = {
  url?: string | undefined;
  checklist?: string | undefined;
  problem?: string | undefined;
};

const nothing: Draft = {};
let draft = nothing;
const listeners = new Set<() => void>();

export function addToEnquiry(next: Draft) {
  draft = { ...draft, ...next };
  for (const listener of listeners) listener();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const useEnquiry = () =>
  useSyncExternalStore(
    subscribe,
    () => draft,
    () => nothing,
  );
