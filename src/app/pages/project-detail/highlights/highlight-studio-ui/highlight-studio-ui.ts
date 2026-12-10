import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HighlightCard } from '../highlight-card/highlight-card';

/**
 * Highlight: the dark studio-hardware UI designed directly in the browser and the SVG audiogram.
 */
@Component({
  selector: 'app-highlight-studio-ui',
  imports: [HighlightCard, TranslatePipe],
  templateUrl: './highlight-studio-ui.html',
})
export class HighlightStudioUi {
  /** Excerpt from IncuSync's design tokens. */
  readonly code = `// --- PRIMARY (Cyan / Ear Left) ---
--primary-500: #00b4d8;
// --- SECONDARY (Red / Ear Right) ---
--secondary-500: #ff3355;
// --- TINTED-GRAY (Emerald Slate) ---
--tinted-gray-500: #3b544a;
// --- NEUTRAL (Titanium Steel) ---
--neutral-300: #d1d7dc;`;
}
