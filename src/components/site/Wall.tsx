import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { kinds } from "@/data/kinds";
import { hueOf } from "@/data/network";
import type { OpenLink } from "@/lib/openLink";
import {
  apart,
  COLUMNS,
  sectorOf,
  sectors,
  STEP,
  tiles,
  turnWall,
  type Tile,
  type Turner,
} from "@/lib/wall";
import { ProjectPicture } from "./ProjectPicture";

const first = tiles.find((tile) => tile.size === 2)!;
/** Straight ahead before any script runs: the middle of the websites. */
const START = ((sectors[0]!.columns - 1) / 2) * STEP;

const ringSize = {
  "--ring": (0.5 / Math.tan(Math.PI / COLUMNS)).toFixed(4),
} as CSSProperties;
const place = (angle: number, row: number, rows: number, size = 1) =>
  ({
    "--a": (-angle).toFixed(3) + "deg",
    "--y": row,
    "--rows": rows,
    "--s": size,
  }) as CSSProperties;

/** The first screen: every website and app as a picture on a wall that turns around the visitor. */
export function Wall({ link }: { link: OpenLink }) {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const turner = useRef<Turner | null>(null);
  const pointed = useRef(false);
  const [now, setNow] = useState<Tile>(first);
  const [front, setFront] = useState<Tile>(first);
  const [drifts, setDrifts] = useState(false);

  useEffect(() => {
    const wall = turnWall(
      stage.current!,
      ring.current!,
      (tile) => {
        setFront(tile);
        if (!pointed.current) setNow(tile);
      },
      setDrifts,
    );
    turner.current = wall;
    return wall.stop;
  }, []);

  const arrows = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = tiles[(tiles.indexOf(now) + step + tiles.length) % tiles.length]!;
    ring.current
      ?.querySelector<HTMLElement>(`a[data-id="${next.item.id}"]`)
      ?.focus({ preventScroll: true });
  };
  const here = sectorOf(front);

  return (
    <section
      className="wall"
      aria-labelledby="wall-title"
      style={{ "--hue": hueOf(now.item) } as CSSProperties}
    >
      <div className="wall-stage" ref={stage} style={ringSize}>
        <div className="wall-enter">
          <div className="wall-ring" ref={ring} onKeyDown={arrows}>
            {sectors.map((sector) => (
              <div
                key={sector.id}
                className="wall-sector"
                role="group"
                aria-label={`${sector.label}, ${sector.count}`}
              >
                <p
                  className="wall-label"
                  aria-hidden="true"
                  data-angle={sector.start * STEP}
                  data-away={apart(sector.start * STEP, START) > 78}
                  style={place(sector.start * STEP, 0, sector.labelRows)}
                >
                  <b>{sector.count}</b>
                  {sector.label}
                </p>
                {sector.tiles.map((tile) => (
                  <a
                    key={tile.item.id}
                    {...link(tile.item)}
                    className="wall-tile"
                    data-id={tile.item.id}
                    data-angle={tile.angle}
                    data-away={apart(tile.angle, START) > 78}
                    data-now={tile === now}
                    tabIndex={tile === now ? 0 : -1}
                    aria-label={`${tile.item.name}: ${tile.item.subject}`}
                    draggable={false}
                    style={
                      {
                        ...place(tile.angle, tile.row, tile.size, tile.size),
                        "--hue": hueOf(tile.item),
                      } as CSSProperties
                    }
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "mouse") return;
                      pointed.current = true;
                      setNow(tile);
                    }}
                    onPointerLeave={() => (pointed.current = false)}
                    onFocus={() => {
                      turner.current?.drift(false);
                      setNow(tile);
                      if (apart(tile.angle, front.angle) > STEP) turner.current?.face(tile.angle);
                    }}
                  >
                    <ProjectPicture
                      item={tile.item}
                      decorative
                      eager={apart(tile.angle, START) < 40}
                      sizes={
                        tile.size === 2
                          ? "(max-width: 740px) 76vw, 34vw"
                          : "(max-width: 740px) 38vw, 17vw"
                      }
                    />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="wall-bar">
          <p className="wall-now">
            <b>{now.item.name}</b> <span>{now.item.does}</span>
            <span className="wall-short">{now.item.subject}</span>
          </p>
          <div className="wall-turn">
            <button
              type="button"
              className="icon-btn"
              aria-label="Turn the wall left"
              onClick={() => turner.current?.step(-3)}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={drifts ? "Stop the slow turn" : "Turn slowly"}
              onClick={() => turner.current?.drift(!drifts)}
            >
              {drifts ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Turn the wall right"
              onClick={() => turner.current?.step(3)}
            >
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="wall-sectors" role="group" aria-label="Turn the wall to">
            {sectors.map((sector) => (
              <button
                type="button"
                key={sector.id}
                aria-pressed={sector === here}
                onClick={() => turner.current?.show(sector)}
              >
                {sector.label} <span>{sector.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="wall-text">
          <h1 id="wall-title">
            One person made <span>all of this.</span>
          </h1>
          <div className="wall-say">
            <p>
              I’m Alexios Papaioannou. I publish websites, build the apps that answer what an
              article can’t, and write the code that runs behind them.
            </p>
            <div className="actions">
              <a href="#ecosystem" className="btn hot">
                See how it connects <ArrowDown size={17} />
              </a>
              <a href="#services" className="btn quiet">
                What I can do for you
              </a>
            </div>
          </div>
        </div>

        <ul className="tally" aria-label="Kinds of project">
          {kinds.map((kind) => (
            <li key={kind.id} data-kind={kind.id}>
              <a href={"#" + kind.hash}>
                <b>{kind.count}</b>
                <span>{kind.label}</span>
                <small>{kind.short}</small>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
