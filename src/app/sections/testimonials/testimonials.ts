import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Reveal } from '../../shared/directives/reveal';

/**
 * A colleague's reference.
 */
interface Testimonial {
  /** Name and role of the author. */
  name: string;
  /** The reference text. */
  text: string;
}

/**
 * Testimonials section showing references from former teammates.
 */
@Component({
  selector: 'app-testimonials',
  imports: [TranslatePipe, Reveal],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  /** References displayed in the section. */
  public myTestemonials: Testimonial[] = [
    {
      name: 'Jermaine Jérôme Bärwolf, Fullstack Developer',
      text: 'Timo was the structural backbone of our project. From day one, he set up a clean architecture and global styling, which made teamwork incredibly smooth. He works in a highly structured manner and tackles difficult technical challenges with ease.',
    },
    {
      name: 'Kevin Reinhold Triebe, Frontend Developer',
      text: 'Timo is an absolute must-have for any CSS-heavy project. He has a sharp logical mind and is always ready to step in whenever the team gets stuck. From the very beginning, he contributed brilliant ideas and executed them flawlessly. His technical expertise and proactive attitude are outstanding.',
    },
    {
      name: 'Magdalena Laurisch, Developer & Teammate',
      text: 'Timo ist ein sehr kompetenter und organisierter Kollege, der auch als Teamleader überzeugt. Besonders im Bereich CSS verfügt er über enormes Fachwissen und arbeitet sehr akribisch und aufmerksam. Timo ist ein super Kollege, der jedes Team bereichert.',
    },
  ];

  /** Strings from each balloon to the bear's paw, in scene coordinates (1130 × 1100). */
  protected readonly strings = [
    'M180 468C210 540 330 550 400 580C470 610 520 690 547 762',
    'M564 384C556 520 560 640 584 737',
    'M939 462C930 490 880 495 840 515C740 565 670 640 624 747',
  ];
}
