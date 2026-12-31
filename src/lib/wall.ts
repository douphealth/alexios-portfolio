/**
 * The wall on the first screen: a ring of pictures around the visitor, three rows high, with one
 * sector per subject. This file decides where each picture hangs and how the ring turns.
 */
import { allSites, newestApps, type NetworkItem } from "@/data/network";
import { appTopics } from "@/data/portfolio";

const ROWS = 3;

export type Tile = { item: NetworkItem; column: number; row: number; size: 1 | 2; angle: number };
export type Sector = {
  id: string;
  label: string;
  count: number;
  start: number;
  columns: number;
  labelRows: number;
  tiles: Tile[];
};

/** These hang twice as large. One per subject, two for the websites. */
const large = new Set([
  "GearUpToFit",
  "Plantastic Haven",
  "Signalroom",
  "Kind Tide",
  "Homeswitch",
  "Roadmuse",
  "Plaka",
]);

type Draft = Omit<Sector, "tiles"> & { tiles: Omit<Tile, "angle">[] };

/** Fills whole columns: the name of the subject takes the one, two or three cells left over. */
function hang(id: string, label: string, items: NetworkItem[], start: number, turn: number): Draft {
  const big = items.filter((item) => large.has(item.name));
  const small = items.filter((item) => !large.has(item.name));
  const cells = small.length + big.length * 4;
  const labelRows = ROWS - (cells % ROWS);
  const columns = (cells + labelRows) / ROWS;
  const taken = new Set<string>();
  const take = (column: number, row: number) => taken.add(column + ":" + row);
  for (let row = 0; row < labelRows; row++) take(0, row);
  const tiles: Draft["tiles"] = big.map((item, i) => {
    const [column, row] = [1 + i * 3, (i + turn) % 2];
    for (const c of [0, 1]) for (const r of [0, 1]) take(column + c, row + r);
    return { item, column: start + column, row, size: 2 };
  });
  for (let cell = 0; cell < columns * ROWS && small.length; cell++) {
    const [column, row] = [Math.floor(cell / ROWS), cell % ROWS];
    if (taken.has(column + ":" + row)) continue;
    tiles.push({ item: small.shift()!, column: start + column, row, size: 1 });
  }
  return { id, label, count: items.length, start, columns, labelRows, tiles };
}

const drafts: Draft[] = [];
for (const [i, [id, label, items]] of [
  ["websites", "Websites", allSites] as const,
  ...appTopics.map(
    (topic) => [topic, topic, newestApps.filter((app) => app.topic === topic)] as const,
  ),
].entries()) {
  const last = drafts.at(-1);
  drafts.push(hang(id, label, [...items], last ? last.start + last.columns : 0, i));
}

export const COLUMNS = drafts.reduce((sum, sector) => sum + sector.columns, 0);
export const STEP = 360 / COLUMNS;
export const sectors: Sector[] = drafts.map((sector) => ({
  ...sector,
  tiles: sector.tiles
    .map((tile) => ({ ...tile, angle: (tile.column + (tile.size - 1) / 2) * STEP }))
    .sort((a, b) => a.angle - b.angle || a.row - b.row),
}));
export const tiles = sectors.flatMap((sector) => sector.tiles);
export const sectorOf = (tile: Tile) => sectors.find((sector) => sector.tiles.includes(tile))!;

/** The angle between two directions, 0 to 180. */
export const apart = (a: number, b: number) => Math.abs(((((a - b) % 360) + 540) % 360) - 180);

export type Turner = {
  /** Turns the shortest way until this direction is in front. */
  face: (angle: number) => void;
  /** Turns until a sector is in front: its middle, or its large picture on a narrow screen. */
  show: (sector: Sector) => void;
  step: (columns: number) => void;
  /** Starts or stops the slow turn. */
  drift: (on: boolean) => void;
  stop: () => void;
};

/** Degrees in a second while nobody touches the wall. */
const DRIFT = 1.5;

/**
 * Turns the ring by dragging, by a sideways scroll and on request. Until then it drifts slowly. The
 * drift waits while the pointer is on the wall, ends with the first turn and never starts for
 * visitors who asked their device for less motion.
 */
export function turnWall(
  stage: HTMLElement,
  ring: HTMLElement,
  onFace: (tile: Tile) => void,
  onDrift: (on: boolean) => void,
): Turner {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hung = [...ring.querySelectorAll<HTMLElement>("[data-angle]")].map((el) => ({
    el,
    angle: Number(el.dataset["angle"]),
  }));
  let depth = 1000;
  let half = 30;
  const measure = () => {
    depth = parseFloat(getComputedStyle(stage).perspective) || 1000;
    half = (Math.atan(stage.clientWidth / 2 / depth) * 180) / Math.PI;
  };
  measure();
  const middleOf = ({ start, columns }: Sector) => {
    const seen = (half * 2) / STEP - 0.7;
    if (seen < 2) return (start + 1.5) * STEP;
    return (start + (Math.min(seen, columns) - 1) / 2) * STEP;
  };

  let turn = middleOf(sectors[0]!);
  let goal = turn;
  let lean = 0;
  let leanGoal = 0;
  let frame = 0;
  let before = 0;
  let front: Tile | undefined;
  let drifting = false;
  let waiting = false;
  let seen = true;

  const drift = (on: boolean) => {
    if (drifting === on) return;
    drifting = on;
    onDrift(on);
    if (on) run();
  };

  const draw = () => {
    const at = turn + lean;
    ring.style.setProperty("--turn", at.toFixed(3) + "deg");
    for (const { el, angle } of hung) {
      const away = String(apart(angle, at) > 78);
      if (el.dataset["away"] !== away) el.dataset["away"] = away;
    }
    const nearest = tiles.reduce((best, tile) =>
      apart(tile.angle, turn) + Math.abs(tile.row - 1) / 9 <
      apart(best.angle, turn) + Math.abs(best.row - 1) / 9
        ? tile
        : best,
    );
    if (nearest !== front) onFace((front = nearest));
  };
  const tick = (time: number) => {
    const passed = Math.min(time - before, 50);
    before = time;
    const share = still.matches ? 1 : 1 - Math.exp(-passed / 170);
    const drifts = drifting && !waiting && seen && !document.hidden;
    if (drifts) goal += (passed * DRIFT) / 1000;
    turn += (goal - turn) * share;
    lean += (leanGoal - lean) * share;
    draw();
    const done = !drifts && Math.abs(goal - turn) < 0.02 && Math.abs(leanGoal - lean) < 0.02;
    frame = done ? 0 : requestAnimationFrame(tick);
  };
  function run() {
    if (frame) return;
    before = performance.now();
    frame = requestAnimationFrame(tick);
  }
  const face = (angle: number) => {
    drift(false);
    goal = turn + ((((angle - turn) % 360) + 540) % 360) - 180;
    run();
  };

  const perPixel = () => 180 / Math.PI / depth;
  let drag: { x: number; turn: number; id: number; moved: boolean } | undefined;
  let trail: { x: number; time: number }[] = [];
  const down = (e: PointerEvent) => {
    if (e.button) return;
    drag = { x: e.clientX, turn, id: e.pointerId, moved: false };
    trail = [{ x: e.clientX, time: e.timeStamp }];
  };
  const move = (e: PointerEvent) => {
    if (drag?.id === e.pointerId) {
      const x = e.clientX - drag.x;
      if (!drag.moved && Math.abs(x) > 6) {
        drag.moved = true;
        drift(false);
        leanGoal = 0;
        stage.setPointerCapture(e.pointerId);
        stage.dataset["held"] = "true";
      }
      if (!drag.moved) return;
      goal = turn = drag.turn - x * perPixel();
      trail = [
        ...trail.filter((t) => e.timeStamp - t.time < 90),
        { x: e.clientX, time: e.timeStamp },
      ];
      run();
    } else if (e.pointerType === "mouse" && !still.matches) {
      const box = stage.getBoundingClientRect();
      leanGoal = ((e.clientX - box.left) / box.width - 0.5) * 9;
      run();
    }
  };
  const up = (e: PointerEvent) => {
    if (drag?.id !== e.pointerId) return;
    if (drag.moved) {
      const first = trail[0]!;
      const speed = (e.clientX - first.x) / Math.max(e.timeStamp - first.time, 16);
      if (e.type === "pointerup") goal = turn - speed * perPixel() * 260;
      delete stage.dataset["held"];
      run();
      // The click that ends a drag must not open the picture under it.
      const block = (click: Event) => {
        click.preventDefault();
        click.stopPropagation();
      };
      stage.addEventListener("click", block, { capture: true, once: true });
      setTimeout(() => stage.removeEventListener("click", block, { capture: true }), 60);
    }
    drag = undefined;
  };
  const enter = (e: PointerEvent) => {
    if (e.pointerType === "mouse") waiting = true;
  };
  const leave = () => {
    waiting = false;
    leanGoal = 0;
    run();
  };
  const wheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    drift(false);
    goal += e.deltaX * perPixel();
    run();
  };
  const noDrag = (e: Event) => e.preventDefault();
  stage.addEventListener("pointerdown", down);
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerup", up);
  stage.addEventListener("pointercancel", up);
  stage.addEventListener("pointerenter", enter);
  stage.addEventListener("pointerleave", leave);
  stage.addEventListener("wheel", wheel, { passive: false });
  stage.addEventListener("dragstart", noDrag);
  window.addEventListener("resize", measure);
  document.addEventListener("visibilitychange", run);
  const watch = new IntersectionObserver(([entry]) => {
    seen = Boolean(entry?.isIntersecting);
    run();
  });
  watch.observe(stage);
  draw();
  drift(!still.matches);

  return {
    face,
    show: (sector) => face(middleOf(sector)),
    drift,
    step: (columns) => {
      drift(false);
      goal += columns * STEP;
      run();
    },
    stop: () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      document.removeEventListener("visibilitychange", run);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("pointerenter", enter);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("wheel", wheel);
      stage.removeEventListener("dragstart", noDrag);
      window.removeEventListener("resize", measure);
    },
  };
}
