import { experience } from "../data/experience";
import { HOME, places } from "../data/places";
import { project } from "./projection";

export const ARC_COUNT = experience.length;

/** Everything the camera and the map can be told to do, as plain numbers GSAP can tween. */
export interface SceneState {
  /** camera target, scene units */
  tx: number;
  ty: number;
  dist: number;
  /** degrees from straight down */
  tilt: number;
  /** degrees around the target */
  az: number;
  /** horizontal shift of the projection, fraction of width (positive = map moves right) */
  shift: number;
  mapAlpha: number;
  /** highlighted area around a place */
  fx: number;
  fy: number;
  fr: number;
  beam: number;
  [arc: `p${number}` | `a${number}`]: number;
}

export type SceneName =
  | "home"
  | "impact"
  | "experience"
  | `exp-${string}`
  | "skills"
  | "projects"
  | "about"
  | "contact";

const [hx, hy] = project(places[HOME].coords);

function arcs(progress: (i: number) => number, alpha: (i: number) => number) {
  const out: Record<string, number> = {};
  for (let i = 0; i < ARC_COUNT; i++) {
    out[`p${i}`] = progress(i);
    out[`a${i}`] = alpha(i);
  }
  return out;
}

const noArcs = arcs(() => 0, () => 0);
const allArcs = (alpha: number) => arcs(() => 1, () => alpha);

const base = { fx: hx, fy: hy, fr: 0, beam: 1 };

const scenes: Record<string, SceneState> = {
  home: { ...base, tx: -0.7, ty: 0.4, dist: 15.5, tilt: 38, az: -8, shift: 0.22, mapAlpha: 1, ...noArcs } as SceneState,
  impact: { ...base, tx: 0.6, ty: -1.2, dist: 8.5, tilt: 46, az: 12, shift: -0.2, mapAlpha: 0.75, fr: 0.9, ...noArcs } as SceneState,
  experience: { ...base, tx: 0.9, ty: -1.6, dist: 7, tilt: 30, az: 0, shift: 0.2, mapAlpha: 0.9, fr: 0.6, ...noArcs } as SceneState,
  skills: { ...base, tx: -0.8, ty: 0.2, dist: 17, tilt: 22, az: -20, shift: 0.25, mapAlpha: 0.35, beam: 0.5, ...allArcs(0.35) } as SceneState,
  projects: { ...base, tx: -0.8, ty: 0.2, dist: 19, tilt: 12, az: 10, shift: -0.25, mapAlpha: 0.22, beam: 0.3, ...allArcs(0.25) } as SceneState,
  about: { ...base, tx: hx + 0.7, ty: hy + 0.4, dist: 10, tilt: 40, az: -25, shift: -0.3, mapAlpha: 0.4, beam: 0.45, ...allArcs(0.3) } as SceneState,
  contact: { ...base, tx: hx - 0.9, ty: hy + 0.25, dist: 5.2, tilt: 50, az: 18, shift: 0.2, mapAlpha: 0.7, fr: 0.5, beam: 1, ...allArcs(0.5) } as SceneState,
};

type Framing = Pick<SceneState, "tx" | "ty" | "dist" | "tilt" | "az" | "fr">;

/**
 * Jobs whose scene zooms right into the destination instead of framing the whole arc.
 * Centred slightly south-east of the city so the incoming arc stays in view.
 */
const closeUps: Record<string, (cx: number, cy: number) => Framing> = {
  bashi: (cx, cy) => ({ tx: cx + 0.15, ty: cy - 0.35, dist: 2.6, tilt: 50, az: -18, fr: 0.3 }),
};

experience.forEach((job, i) => {
  const [cx, cy] = project(places[job.place].coords);
  const span = Math.hypot(cx - hx, cy - hy);
  const framing: Framing = closeUps[job.id]?.(cx, cy) ?? {
    tx: (hx + cx) / 2,
    ty: (hy + cy) / 2 - 0.25,
    dist: 4.4 + span * 1.65,
    tilt: 34 + Math.min(span, 5) * 2,
    az: i % 2 === 0 ? -10 : 10,
    fr: 0.45 + span * 0.08,
  };
  scenes[`exp-${job.id}`] = {
    ...framing,
    shift: 0.22,
    mapAlpha: 0.95,
    fx: cx,
    fy: cy,
    beam: 1,
    ...arcs(
      (j) => (j <= i ? 1 : 0),
      (j) => (j === i ? 1 : j < i ? 0.3 : 0),
    ),
  } as SceneState;
});

export function getScene(name: SceneName): SceneState {
  return scenes[name] ?? scenes.home;
}
