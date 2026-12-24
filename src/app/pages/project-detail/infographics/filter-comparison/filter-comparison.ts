import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { FREQUENCIES, LEVELS_DB, plotPoints, plotX, plotY, POGO_DB, toSvgPoints } from '../plot';

/** Gains of the seven PK filters after IncuSync's correction; together they hit the targets. */
const PK_GAINS_DB = [-0.04, -0.59, -0.62, 10.37, 13.4, 20.06, 24.24];

/** Filter quality for a bandwidth of one octave. */
const OCTAVE_Q = 1.41;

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
  readonly frequencies = FREQUENCIES;

  /** Grid lines of the boost axis with their position. */
  readonly levels = LEVELS_DB.map((db) => ({ db, y: plotY(db) }));

  /** The calculated points in percent of the chart area. */
  readonly points = plotPoints(POGO_DB);

  /** The GraphicEQ curve as SVG points. */
  readonly graphicEq = toSvgPoints(this.points);

  /** The curve of the PK filters as SVG points. */
  readonly pkFilters = this.pkPoints(0, 7);

  /** The boost the PK filters lose between 1 and 8 kHz, as SVG polygon. */
  readonly lost = `${this.pkPoints(3, 6)} ${toSvgPoints(this.points.slice(3, 7).reverse())}`;

  /** The gap at 6 kHz in percent of the chart area. */
  readonly gap = {
    x: plotX(GAP_OCTAVE),
    top: plotY(30),
    bottom: plotY(pkChainDb(GAP_OCTAVE)),
  };

  /** Samples the PK curve between two octaves, 16 points per octave. */
  private pkPoints(from: number, to: number): string {
    return Array.from({ length: (to - from) * 16 + 1 }, (_, i) => from + i / 16)
      .map((octave) => `${plotX(octave)},${plotY(pkChainDb(octave))}`)
      .join(' ');
  }
}
