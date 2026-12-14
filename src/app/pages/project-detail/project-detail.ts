import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { BtnCtaPrimary } from '../../shared/components/btn-cta-primary/btn-cta-primary';
import { BtnCtaSecondary } from '../../shared/components/btn-cta-secondary/btn-cta-secondary';
import { Reveal } from '../../shared/directives/reveal';
import { CodeExcerpt } from './code-excerpt/code-excerpt';
import { Closeups } from './infographics/closeups/closeups';
import { FilterComparison } from './infographics/filter-comparison/filter-comparison';

/**
 * Case study page for IncuSync: mission, how it works, technical highlights and status.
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
    FilterComparison,
    Closeups,
  ],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  /** The three steps of the "how it works" list, as translation key prefixes. */
  readonly steps = ['STEP_1', 'STEP_2', 'STEP_3'];

  /** Export for the example audiogram in the screenshot. */
  readonly configFile = `Preamp: -31 dB
Channel: L
GraphicEQ: 125 0; 250 0; 500 2.5; 1000 15; 2000 22.5; 4000 30; 8000 30; 16000 0
Channel: R
GraphicEQ: 125 0; 250 0; 500 2.5; 1000 12.5; 2000 20; 4000 27.5; 8000 30; 16000 0`;

  /** Excerpt from IncuSync's pogo.ts and pre-amp.ts. */
  readonly pogoCode = `const BASS_CORRECTION_DB = { 125: -10, 250: -10, 500: -5 };
const MAX_GAIN_DB = 30;

export function calculatePogoGain(
  frequency: number,
  hearingLossDb: number,
): number {
  const correction = BASS_CORRECTION_DB[frequency] ?? 0;
  return Math.min(
    MAX_GAIN_DB,
    Math.max(0, 0.5 * hearingLossDb + correction),
  );
}

export function calculatePreAmp(gainsDb: number[]): number {
  return Math.floor(-Math.max(0, ...gainsDb) - 1);
}`;

  /** Excerpt from IncuSync's pogo.spec.ts. */
  readonly specCode = `it('caps the gain at 30 dB', () => {
  const result = calculatePogoGain(4000, 120);

  expect(result).toBe(30); // 60 - 0 = 60, cut off at 30
});`;
}
