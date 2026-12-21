// Generates the dotted map of the Americas used by the background scene.
// Source: Natural Earth land polygons (public domain) via the `world-atlas` package.
//
//   node scripts/generate-map-points.mjs
//
// Output: src/assets/map/americas-points.bin
//   Uint32 interiorCount, Uint32 coastCount,
//   then (interiorCount + coastCount) pairs of Int16 [lon*100, lat*100]
import { readFileSync, writeFileSync } from "node:fs";
import { feature, mesh } from "topojson-client";
import { geoBounds, geoContains } from "d3-geo";

const REGION = { lonMin: -128, lonMax: -30, latMin: -57, latMax: 52 };
const GRID_STEP = 0.36; // degrees between interior dots
const COAST_STEP = 0.16; // degrees between coastline dots
const OUT = new URL("../src/assets/map/americas-points.bin", import.meta.url);

// Deterministic PRNG so the output is stable between runs
let seed = 20261220;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);

const topo = JSON.parse(readFileSync(new URL("../node_modules/world-atlas/land-50m.json", import.meta.url)));
const land = feature(topo, topo.objects.land);

const inRegion = (lon, lat) =>
  lon >= REGION.lonMin && lon <= REGION.lonMax && lat >= REGION.latMin && lat <= REGION.latMax;

// Split the land MultiPolygon into polygons and keep those touching the region
const polygons = land.features
  .flatMap((f) => (f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [f.geometry.coordinates]))
  .map((coordinates) => {
    const geo = { type: "Polygon", coordinates };
    const [[w, s], [e, n]] = geoBounds(geo);
    return { geo, w, s, e, n };
  })
  .filter((p) => p.e >= REGION.lonMin && p.w <= REGION.lonMax && p.n >= REGION.latMin && p.s <= REGION.latMax);

const interior = [];
for (let lat = REGION.latMin; lat <= REGION.latMax; lat += GRID_STEP) {
  for (let lon = REGION.lonMin; lon <= REGION.lonMax; lon += GRID_STEP) {
    const jl = lon + (rand() - 0.5) * GRID_STEP * 0.9;
    const jt = lat + (rand() - 0.5) * GRID_STEP * 0.9;
    const hit = polygons.some(
      (p) => jl >= p.w && jl <= p.e && jt >= p.s && jt <= p.n && geoContains(p.geo, [jl, jt]),
    );
    if (hit) interior.push(jl, jt);
  }
}

// Coastline: sample along land boundaries
const coastline = mesh(topo, topo.objects.land);
const coast = [];
for (const line of coastline.coordinates) {
  for (let i = 1; i < line.length; i++) {
    const [x0, y0] = line[i - 1];
    const [x1, y1] = line[i];
    const len = Math.hypot(x1 - x0, y1 - y0);
    // Real coastline segments are short; long ones are artifacts (antimeridian / polygon seams)
    if (len > 1.5) continue;
    const steps = Math.max(1, Math.round(len / COAST_STEP));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const lon = x0 + (x1 - x0) * t + (rand() - 0.5) * 0.06;
      const lat = y0 + (y1 - y0) * t + (rand() - 0.5) * 0.06;
      if (inRegion(lon, lat)) coast.push(lon, lat);
    }
  }
}

const header = new Uint32Array([interior.length / 2, coast.length / 2]);
const body = Int16Array.from([...interior, ...coast], (v) => Math.round(v * 100));
const buf = Buffer.concat([Buffer.from(header.buffer), Buffer.from(body.buffer)]);
writeFileSync(OUT, buf);
console.log(`interior: ${header[0]}  coast: ${header[1]}  bytes: ${buf.length}`);
