import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { BtnCtaPrimary } from '../../shared/components/btn-cta-primary/btn-cta-primary';
import { BtnCtaSecondary } from '../../shared/components/btn-cta-secondary/btn-cta-secondary';
import { Reveal } from '../../shared/directives/reveal';
import { HighlightPracticeTest } from './highlights/highlight-practice-test/highlight-practice-test';
import { HighlightPogo } from './highlights/highlight-pogo/highlight-pogo';
import { HighlightPureFunctions } from './highlights/highlight-pure-functions/highlight-pure-functions';
import { HighlightStudioUi } from './highlights/highlight-studio-ui/highlight-studio-ui';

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
    HighlightPracticeTest,
    HighlightPogo,
    HighlightPureFunctions,
    HighlightStudioUi,
  ],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  /** The three steps of the "how it works" list, as translation key prefixes. */
  readonly steps = ['STEP_1', 'STEP_2', 'STEP_3'];
}
