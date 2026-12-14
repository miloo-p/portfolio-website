import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Infographic: the four guardrails of the concept, each with a line icon.
 */
@Component({
  selector: 'app-guardrails',
  imports: [TranslatePipe],
  templateUrl: './guardrails.html',
  styleUrl: './guardrails.scss',
})
export class Guardrails {
  /** Icon paths on a 24 × 24 grid, in the order of the translated items: cross, exit, lock, heart. */
  protected readonly icons = [
    'M9 3h6v6h6v6h-6v6H9v-6H3V9h6zM3 3l18 18',
    'M10 4H5v16h5M9 12h11M16 8l4 4-4 4',
    'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2',
    'M12 20.5 4.2 12.7a4.9 4.9 0 0 1 7-7l.8.8.8-.8a4.9 4.9 0 0 1 7 7z',
  ];
}
