import type { MouseEvent } from "react";
import type { NetworkItem } from "@/data/network";
import { hrefOf, type Explore } from "./explore";

export type Change = (next: Explore, how?: { keep?: boolean }) => void;
export type OpenLink = (item: NetworkItem) => {
  href: string;
  onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
};

/**
 * A real link to a project’s details. A plain click opens them over the current page. A new tab, a
 * shared address and a page without JavaScript use the link itself.
 */
export const openLink =
  (state: Explore, change: Change): OpenLink =>
  (item) => ({
    href: hrefOf({ track: state.track, open: item.id }),
    onClick: (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.button) return;
      event.preventDefault();
      change({ ...state, open: item.id });
    },
  });
