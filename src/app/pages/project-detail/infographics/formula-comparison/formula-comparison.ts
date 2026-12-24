import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { FREQUENCIES, LEVELS_DB, plotPoints, plotX, plotY, POGO_DB, toSvgPoints } from '../plot';

/** NAL-R boost in dB for the same audiogram, calculated with IncuSync's `calculateNalRGain`. */
const NAL_R_DB = [0, 0, 1.15, 14.8, 17.45, 20, 20, 0];

/** Octave of 4 kHz, where both formulas reach their limit. */
const LIMIT_OCTAVE = 5;

/**
 * Infographic: how much less NAL-R boosts the highs than POGO for the same audiogram.
 * Shares the styles of the filter comparison.
 */
@Component({
  selector: 'app-formula-comparison',
  imports: [TranslatePipe],
  templateUrl: './formula-comparison.html',
  styleUrl: '../filter-comparison/filter-comparison.scss',
})
export class FormulaComparison {
  /** Labels of the frequency axis, one per octave. */
  readonly frequencies = FREQUENCIES;

  /** Grid lines of the boost axis with their position. */
  readonly levels = LEVELS_DB.map((db) => ({ db, y: plotY(db) }));

  /** The calculated NAL-R points in percent of the chart area. */
  readonly points = plotPoints(NAL_R_DB);

  /** The NAL-R curve as SVG points. */
  readonly nalR = toSvgPoints(this.points);

  /** The POGO curve as SVG points. */
  readonly pogo = toSvgPoints(plotPoints(POGO_DB));

  /** The boost that is gone since the switch, as SVG polygon. */
  readonly removed = `${this.pogo} ${toSvgPoints([...this.points].reverse())}`;

  /** The difference at 4 kHz in percent of the chart area. */
  readonly gap = {
    x: plotX(LIMIT_OCTAVE),
    top: plotY(POGO_DB[LIMIT_OCTAVE]),
    bottom: plotY(NAL_R_DB[LIMIT_OCTAVE]),
  };
}
