/**
 * Build-time world map for the Global Business Network section.
 * Produces a dot-matrix map as one compact SVG path (no runtime library, no map tiles)
 * plus projected [x, y] positions for the markers. Runs only during `astro build`.
 */
import { geoContains, geoNaturalEarth1 } from 'd3-geo';
import { feature } from 'topojson-client';
import land110 from 'world-atlas/land-110m.json';

export const MAP_W = 1000;
export const MAP_H = 500;

const land = feature(land110 as any, (land110 as any).objects.land) as any;
const projection = geoNaturalEarth1().fitExtent(
  [
    [0, 0],
    [MAP_W, MAP_H],
  ],
  { type: 'Sphere' } as any,
);

let cache: string | null = null;

/** One SVG path of round dots (zero-length strokes) over every land cell of the grid. */
export function landDotsPath(step = 8): string {
  if (cache) return cache;
  const parts: string[] = [];
  for (let y = step / 2; y < MAP_H; y += step) {
    for (let x = step / 2; x < MAP_W; x += step) {
      const ll = projection.invert?.([x, y]);
      if (ll && ll[1] > -58 && geoContains(land, ll)) parts.push(`M${x} ${y}h0`);
    }
  }
  cache = parts.join('');
  return cache;
}

export function project(lon: number, lat: number): [number, number] {
  const p = projection([lon, lat]) ?? [0, 0];
  return [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];
}

/** A curved arc between two projected points (quadratic, lifted towards the north). */
export function arcPath(a: [number, number], b: [number, number]): string {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return `M${a[0]} ${a[1]}Q${mx} ${my - d * 0.35} ${b[0]} ${b[1]}`;
}
