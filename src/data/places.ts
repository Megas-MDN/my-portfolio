/** [longitude, latitude] in degrees */
export type LonLat = readonly [number, number];

export const places = {
  caboFrio: { name: "Cabo Frio", coords: [-42.02, -22.88] },
  saoPaulo: { name: "São Paulo", coords: [-46.63, -23.55] },
  florianopolis: { name: "Florianópolis", coords: [-48.55, -27.59] },
  montevideo: { name: "Montevideo", coords: [-56.16, -34.9] },
  miami: { name: "Miami", coords: [-80.19, 25.76] },
} as const satisfies Record<string, { name: string; coords: LonLat }>;

export type PlaceId = keyof typeof places;

export const HOME: PlaceId = "caboFrio";

/** "22.88°S · 42.02°W" */
export function formatCoords([lon, lat]: LonLat): string {
  const ns = `${Math.abs(lat).toFixed(2)}°${lat < 0 ? "S" : "N"}`;
  const ew = `${Math.abs(lon).toFixed(2)}°${lon < 0 ? "W" : "E"}`;
  return `${ns} · ${ew}`;
}
