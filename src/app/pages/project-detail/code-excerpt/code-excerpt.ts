import { Component, input } from '@angular/core';

/**
 * Code excerpt of a case study with the name of the file it comes from.
 */
@Component({
  selector: 'app-code-excerpt',
  templateUrl: './code-excerpt.html',
  styleUrl: './code-excerpt.scss',
})
export class CodeExcerpt {
  /** File name shown above the code. */
  readonly file = input.required<string>();
  /** The code, shown as preformatted text. */
  readonly code = input.required<string>();
}
