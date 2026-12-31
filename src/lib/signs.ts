import { BookOpenCheck, Handshake, Link2, Radar, SlidersHorizontal } from "lucide-react";
import type { NetworkItem, Program } from "@/data/network";

/** The sign of each program. Programs are private, so they have a sign in place of a screenshot. */
const signs = {
  find: Radar,
  read: BookOpenCheck,
  link: Link2,
  offer: Handshake,
  control: SlidersHorizontal,
} as const;

export const asProgram = (item: NetworkItem) =>
  item.kind === "Program" ? (item as Program) : undefined;
export const signOf = (program: Program) => signs[program.sign];
