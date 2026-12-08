import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { BtnCtaPrimary } from '../../shared/components/btn-cta-primary/btn-cta-primary';
import { BtnCtaSecondary } from '../../shared/components/btn-cta-secondary/btn-cta-secondary';
import { Reveal } from '../../shared/directives/reveal';

/**
 * Case study page for IncuSync: mission, how it works, technical highlights and status.
 */
@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, TranslatePipe, BtnCtaPrimary, BtnCtaSecondary, Reveal],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  /** The three steps of the "how it works" list, as translation key prefixes. */
  readonly steps = ['STEP_1', 'STEP_2', 'STEP_3'];
}
