import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Closing section of the landing page: wordmark, contact links and the forest scene.
 * Turns the whole page green once it fills the lower half of the viewport.
 */
@Component({
  selector: 'app-woodscene',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './woodscene.html',
  styleUrl: './woodscene.scss',
})
export class Woodscene implements OnDestroy {
  private readonly sceneEl = viewChild.required<ElementRef<HTMLElement>>('sceneEl');
  private observer?: IntersectionObserver;

  /**
   * Fireflies in the forest scene: position in % of the scene, size in px, wander range in px,
   * flash cycle `d` and wander loop `w` in s with their negative start offsets `fd`/`wd`.
   * `double` ones flash twice per cycle, `front` ones sit in front of the front tree row.
   */
  protected readonly fireflies = Array.from({ length: 48 }, (_, i) => {
    const rnd = (n: number) => {
      const v = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
      return v - Math.floor(v);
    };
    const front = i % 3 !== 0;
    return {
      x: ((i * 61.8) % 100) + rnd(1) * 2,
      y: front ? 32 + rnd(2) * 50 : 38 + rnd(2) * 32,
      s: front ? 3 + rnd(3) * 2.5 : 2 + rnd(3) * 1.2,
      dx: (rnd(4) - 0.5) * 60,
      dy: (rnd(5) - 0.5) * 28,
      d: 5 + rnd(6) * 5,
      w: 18 + rnd(7) * 12,
      fd: -rnd(8) * 10,
      wd: -rnd(9) * 30,
      double: i % 6 === 1,
      front,
    };
  });

  constructor() {
    afterNextRender(() => {
      this.observer = new IntersectionObserver(
        (entries) =>
          document.documentElement.classList.toggle(
            'is-footer-in-view',
            entries.at(-1)!.isIntersecting,
          ),
        { rootMargin: '0px 0px -50% 0px' },
      );
      this.observer.observe(this.sceneEl().nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    document.documentElement.classList.remove('is-footer-in-view');
  }
}
