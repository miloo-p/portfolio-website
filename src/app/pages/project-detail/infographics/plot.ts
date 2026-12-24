/** Labels of the frequency axis, one per octave. */
export const FREQUENCIES = ['125', '250', '500', '1k', '2k', '4k', '8k', '16k'];

/** Grid lines of the boost axis in dB. */
export const LEVELS_DB = [0, 10, 20, 30];

/** POGO boost in dB for the left ear of the example audiogram, one per octave, then the end point. */
export const POGO_DB = [0, 0, 2.5, 15, 22.5, 30, 30, 0];

/** NAL-R boost in dB for the same audiogram, calculated with IncuSync's `calculateNalRGain`. */
export const NAL_R_DB = [0, 0, 1.15, 14.8, 17.45, 20, 20, 0];

/** Upper end of the chart in dB. */
const MAX_DB = 35;

/**
 * Position on the frequency axis.
 *
 * @param octave - Octaves above 125 Hz.
 * @returns Percent of the chart width.
 */
export function plotX(octave: number): number {
  return (octave / 7) * 100;
}

/**
 * Position on the boost axis.
 *
 * @param db - Boost in dB.
 * @returns Percent of the chart height, from the top.
 */
export function plotY(db: number): number {
  return 100 - (Math.max(0, db) / MAX_DB) * 100;
}

/**
 * Places one boost per octave in the chart.
 *
 * @param gainsDb - Boosts in dB, starting at 125 Hz.
 * @returns The points in percent of the chart area.
 */
export function plotPoints(gainsDb: number[]): { x: number; y: number }[] {
  return gainsDb.map((db, octave) => ({ x: plotX(octave), y: plotY(db) }));
}

/**
 * Joins points for an SVG `points` attribute.
 *
 * @param points - Points in percent of the chart area.
 * @returns E.g. `0,100 14,100`.
 */
export function toSvgPoints(points: { x: number; y: number }[]): string {
  return points.map(({ x, y }) => `${x},${y}`).join(' ');
}
