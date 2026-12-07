import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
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
  private router = inject(Router);
  private readonly sceneEl = viewChild.required<ElementRef<HTMLElement>>('sceneEl');
  private observer?: IntersectionObserver;

  /**
   * Fireflies in the forest scene: position in % of the scene, size in px, drift in px,
   * duration in s. `front` ones sit in front of the front tree row.
   */
  protected readonly fireflies = Array.from({ length: 48 }, (_, i) => {
    // fester Seed: gleiche Verteilung bei jedem Laden, aber ohne Handliste
    const rnd = (n: number) => {
      const v = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
      return v - Math.floor(v);
    };
    const front = i % 3 !== 0;
    return {
      x: ((i * 61.8) % 100) + rnd(1) * 2,
      y: front ? 32 + rnd(2) * 50 : 38 + rnd(2) * 32,
      s: front ? 3 + rnd(3) * 2.5 : 2 + rnd(3) * 1.2,
      dx: (rnd(4) - 0.5) * 32,
      dy: (rnd(5) - 0.5) * 28,
      d: 5 + rnd(6) * 5,
      front,
    };
  });

  constructor() {
    afterNextRender(() => {
      // Sobald die Waldszene die untere Hälfte des Viewports füllt, färbt sich die Seite grün (siehe --page-bg)
      this.observer = new IntersectionObserver(
        // bei schnellem Scrollen kommen mehrere Einträge auf einmal: der letzte ist der aktuelle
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

  /**
   * Navigates to the landing page. Lets keyboard users activate the logo link with Enter.
   */
  goToHome() {
    this.router.navigate(['/']);
  }
}
