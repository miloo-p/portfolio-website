import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HighlightCard } from '../highlight-card/highlight-card';

/**
 * Highlight: calculations and file generator as pure functions, written test-first.
 */
@Component({
  selector: 'app-highlight-pure-functions',
  imports: [HighlightCard, TranslatePipe],
  templateUrl: './highlight-pure-functions.html',
})
export class HighlightPureFunctions {
  /** Excerpt from IncuSync's pogo.spec.ts. */
  readonly code = `it('caps the gain at 30 dB', () => {
  const result = calculatePogoGain(4000, 120);

  expect(result).toBe(30); // 60 - 0 = 60, cut off at 30
});`;
}
