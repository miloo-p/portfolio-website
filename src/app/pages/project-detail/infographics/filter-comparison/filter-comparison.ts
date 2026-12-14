import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/** Boost in dB for the left ear of the example audiogram: 125 Hz to 8 kHz in octaves, then the end point. */
const TARGETS_DB = [0, 0, 2.5, 15, 22.5, 30, 30, 0];

/** Gains of the seven PK filters after IncuSync's correction; together they hit the targets. */
const PK_GAINS_DB = [-0.04, -0.59, -0.62, 10.37, 13.4, 20.06, 24.24];

/** Filter quality for a bandwidth of one octave. */
const OCTAVE_Q = 1.41;

/** Upper end of the chart in dB. */
const MAX_DB = 35;

/** Octave of 6 kHz, where the field test showed the gap. */
const GAP_OCTAVE = Math.log2(6000 / 125);

/**
 * Boost of all PK filters together, with the peaking filter formula from the Audio EQ Cookbook.
 *
 * @param octave - Octaves above 125 Hz.
 * @returns The combined gain in dB.
 */
export function pkChainDb(octave: number): number {
  return PK_GAINS_DB.reduce((sum, gain, band) => {
    const amplitude = 10 ** (gain / 40);
    const ratio = 2 ** (octave - band);
    const offCenter = (1 - ratio ** 2) ** 2;
    const boosted = offCenter + ((amplitude * ratio) / OCTAVE_Q) ** 2;
    const flat = offCenter + (ratio / (amplitude * OCTAVE_Q)) ** 2;
    return sum + 10 * Math.log10(boosted / flat);
  }, 0);
}

/**
 * Infographic: why the export moved from PK filters to GraphicEQ. The bell curves sag between
 * the calculated points, GraphicEQ runs straight through them.
 */
@Component({
  selector: 'app-filter-comparison',
  imports: [TranslatePipe],
  templateUrl: './filter-comparison.html',
  styleUrl: './filter-comparison.scss',
})
export class FilterComparison {
  /** Labels of the frequency axis, one per octave. */
  readonly frequencies = ['125', '250', '500', '1k', '2k', '4k', '8k', '16k'];

  /** Grid lines of the boost axis in dB. */
  readonly levels = [0, 10, 20, 30];

  /** The calculated points in percent of the chart area. */
  readonly points = TARGETS_DB.map((db, octave) => ({ x: this.x(octave), y: this.y(db) }));

  /** The GraphicEQ curve as SVG points. */
  readonly graphicEq = this.points.map(({ x, y }) => `${x},${y}`).join(' ');

  /** The curve of the PK filters as SVG points. */
  readonly pkFilters = this.pkPoints(0, 7);

  /** The boost the PK filters lose between 1 and 8 kHz, as SVG polygon. */
  readonly lost = `${this.pkPoints(3, 6)} ${this.points
    .slice(3, 7)
    .reverse()
    .map(({ x, y }) => `${x},${y}`)
    .join(' ')}`;

  /** The gap at 6 kHz in percent of the chart area. */
  readonly gap = {
    x: this.x(GAP_OCTAVE),
    top: this.y(30),
    bottom: this.y(pkChainDb(GAP_OCTAVE)),
  };

  /**
   * Position on the frequency axis.
   *
   * @param octave - Octaves above 125 Hz.
   * @returns Percent of the chart width.
   */
  x(octave: number): number {
    return (octave / 7) * 100;
  }

  /**
   * Position on the boost axis.
   *
   * @param db - Boost in dB.
   * @returns Percent of the chart height, from the top.
   */
  y(db: number): number {
    return 100 - (Math.max(0, db) / MAX_DB) * 100;
  }

  /** Samples the PK curve between two octaves, 16 points per octave. */
  private pkPoints(from: number, to: number): string {
    return Array.from({ length: (to - from) * 16 + 1 }, (_, i) => from + i / 16)
      .map((octave) => `${this.x(octave)},${this.y(pkChainDb(octave))}`)
      .join(' ');
  }
}
