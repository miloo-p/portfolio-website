import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { BtnCtaPrimary } from '../../shared/components/btn-cta-primary/btn-cta-primary';
import { BtnCtaSecondary } from '../../shared/components/btn-cta-secondary/btn-cta-secondary';
import { Reveal } from '../../shared/directives/reveal';
import { CodeExcerpt } from './code-excerpt/code-excerpt';
import { HearingSample } from './hearing-sample/hearing-sample';
import { Closeups } from './infographics/closeups/closeups';
import { FilterComparison } from './infographics/filter-comparison/filter-comparison';
import { FormulaComparison } from './infographics/formula-comparison/formula-comparison';

/**
 * Case study page for IncuSync: mission, listening sample, how it works, three revised
 * decisions, technical highlights and status.
 */
@Component({
  selector: 'app-project-detail',
  imports: [
    RouterLink,
    TranslatePipe,
    BtnCtaPrimary,
    BtnCtaSecondary,
    Reveal,
    CodeExcerpt,
    HearingSample,
    FilterComparison,
    FormulaComparison,
    Closeups,
  ],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  /** The three steps of the "how it works" list, as translation key prefixes. */
  readonly steps = ['STEP_1', 'STEP_2', 'STEP_3'];

  /** The example export from IncuSync's public demo, with made-up values. */
  readonly configFile = `Preamp: -10 dB
Channel: L
GraphicEQ: 125 0; 250 0; 500 0; 1000 8.2; 2000 7.7; 4000 8.3; 8000 8.3; 16000 0
Channel: R
GraphicEQ: 125 0; 250 0; 500 0; 1000 7.7; 2000 5.7; 4000 6.2; 8000 6.2; 16000 0`;

  /** Excerpt from IncuSync's nal-r.ts. */
  readonly formulaCode = `const MAX_GAIN_DB = 20;
const MAX_LOSS_DB = 60;
const NO_8K_BOOST_LOSS_DB = 70;

export function calculateNalRGain(
  frequency: number,
  hearingLossDb: number,
  averageLossDb: number,
): number {
  if (frequency === 125 || hearingLossDb <= 0) return 0;
  if (
    frequency === 8000 &&
    hearingLossDb >= NO_8K_BOOST_LOSS_DB
  ) {
    return 0;
  }

  const countedLossDb = Math.min(MAX_LOSS_DB, hearingLossDb);
  const gain =
    0.15 * averageLossDb +
    0.31 * countedLossDb +
    CORRECTION_DB[frequency];
  return Math.min(MAX_GAIN_DB, Math.max(0, gain));
}`;

  /** Excerpt from IncuSync's environment.ts, the settings of the public build. */
  readonly exportCode = `/** Settings of the public build on GitHub Pages. */
export const environment = {
  /**
   * Off in public until it is clear if IncuSync
   * counts as a medical device.
   */
  exportEnabled: false,
};`;

  /** Excerpt from IncuSync's nal-r.spec.ts. */
  readonly specCode = `it('counts a loss above 60 dB HL as 60', () => {
  const at60 = calculateNalRGain(2000, 60, 10);
  const at90 = calculateNalRGain(2000, 90, 10);

  expect(at60).toBeCloseTo(19.1);
  expect(at90).toBe(at60);
});`;

  /** Excerpt from IncuSync's ab-playback.ts. */
  readonly playerCode = `/** At 0 dB, a filter changes nothing: the original. */
readonly gains = computed(() => {
  const { left, right } = this.eqService.filters();
  const toGain = (filter: FilterConfig) =>
    this.corrected() ? filter.gain : 0;
  return { left: left.map(toGain), right: right.map(toGain) };
});`;
}
