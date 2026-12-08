import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HighlightCard } from '../highlight-card/highlight-card';

/**
 * Highlight: the field test with a real audiogram that led from PK filters to GraphicEQ.
 */
@Component({
  selector: 'app-highlight-practice-test',
  imports: [HighlightCard, TranslatePipe],
  templateUrl: './highlight-practice-test.html',
})
export class HighlightPracticeTest {
  /** Export for the example audiogram from the screenshots (left/right ear). */
  readonly code = `Preamp: -31 dB
Channel: L
GraphicEQ: 125 0; 250 0; 500 2.5; 1000 15; 2000 22.5; 4000 30; 8000 30; 16000 0
Channel: R
GraphicEQ: 125 0; 250 0; 500 2.5; 1000 12.5; 2000 20; 4000 27.5; 8000 30; 16000 0`;
}
