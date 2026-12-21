import type { LonLat } from "../data/places";

/** Map degrees to scene units (simple equirectangular projection). */
export const LON0 = -60;
export const LAT0 = -5;
export const SCALE = 0.1;

export function project([lon, lat]: LonLat): [number, number] {
  return [(lon - LON0) * SCALE, (lat - LAT0) * SCALE];
}
