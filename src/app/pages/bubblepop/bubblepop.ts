import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Reveal } from '../../shared/directives/reveal';
import { FeedLoop } from './infographics/feed-loop/feed-loop';
import { Guardrails } from './infographics/guardrails/guardrails';
import { ProgramTimeline } from './infographics/program-timeline/program-timeline';
import { ResearchBoards } from './infographics/research-boards/research-boards';

/**
 * Concept page for BubblePOP: problem, concept, validation plan, guardrails and status.
 * Shares the styles of the IncuSync case study, but alternates full-width and two-column sections.
 */
@Component({
  selector: 'app-bubblepop',
  imports: [
    RouterLink,
    TranslatePipe,
    Reveal,
    FeedLoop,
    ProgramTimeline,
    ResearchBoards,
    Guardrails,
  ],
  templateUrl: './bubblepop.html',
  styleUrls: ['../project-detail/project-detail.scss', './bubblepop.scss'],
})
export class Bubblepop {}
