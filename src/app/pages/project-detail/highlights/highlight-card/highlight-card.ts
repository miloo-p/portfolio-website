import { Component, input } from '@angular/core';

/**
 * Shared shell of a case study highlight: heading, text and an optional code excerpt.
 * Holds all highlight styles, so the individual highlights only pass their content.
 */
@Component({
  selector: 'app-highlight-card',
  templateUrl: './highlight-card.html',
  styleUrl: './highlight-card.scss',
})
export class HighlightCard {
  /** Heading of the highlight (already translated). */
  readonly title = input.required<string>();
  /** Body text of the highlight (already translated). */
  readonly text = input.required<string>();
  /** Optional code excerpt, shown as preformatted text. */
  readonly code = input<string>();
  /** Optional label above the code, e.g. the file name. */
  readonly codeLabel = input<string>();
}
