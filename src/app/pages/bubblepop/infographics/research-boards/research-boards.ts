import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Infographic: two research boards, one with interview questions and one with the decision criteria.
 */
@Component({
  selector: 'app-research-boards',
  imports: [TranslatePipe],
  templateUrl: './research-boards.html',
  styleUrl: './research-boards.scss',
})
export class ResearchBoards {}
