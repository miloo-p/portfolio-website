import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Infographic: the closed loop of feed and reaction, with BubblePOP as the way out.
 */
@Component({
  selector: 'app-feed-loop',
  imports: [TranslatePipe],
  templateUrl: './feed-loop.html',
  styleUrl: './feed-loop.scss',
})
export class FeedLoop {}
