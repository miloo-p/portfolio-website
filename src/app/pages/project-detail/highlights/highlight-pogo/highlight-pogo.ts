import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HighlightCard } from '../highlight-card/highlight-card';

/**
 * Highlight: gain calculation with the POGO formula and a pre-amp that prevents clipping.
 */
@Component({
  selector: 'app-highlight-pogo',
  imports: [HighlightCard, TranslatePipe],
  templateUrl: './highlight-pogo.html',
})
export class HighlightPogo {
  /** Excerpt from IncuSync's pogo.ts and pre-amp.ts. */
  readonly code = `const BASS_CORRECTION_DB = { 125: -10, 250: -10, 500: -5 };
const MAX_GAIN_DB = 30;

export function calculatePogoGain(frequency: number, hearingLossDb: number): number {
  const correction = BASS_CORRECTION_DB[frequency] ?? 0;
  return Math.min(MAX_GAIN_DB, Math.max(0, 0.5 * hearingLossDb + correction));
}

export function calculatePreAmp(gainsDb: number[]): number {
  return Math.floor(-Math.max(0, ...gainsDb) - 1);
}`;
}
