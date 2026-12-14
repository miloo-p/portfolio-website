import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Infographic: the four program steps and, below, the three days on which the feed is sampled.
 */
@Component({
  selector: 'app-program-timeline',
  imports: [TranslatePipe],
  templateUrl: './program-timeline.html',
  styleUrl: './program-timeline.scss',
})
export class ProgramTimeline {}
