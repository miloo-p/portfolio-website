import {
  Component,
  HostListener,
  Output,
  EventEmitter,
  Injector,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter } from 'rxjs';

/** Section ids of the landing page in navigation order. */
const SECTION_IDS = ['thatsme', 'skills', 'projects', 'testemonials'] as const;

/**
 * Section navigation used in the header and the mobile menu.
 * Highlights the link of the section currently in the middle of the viewport.
 */
@Component({
  selector: 'app-page-navigation',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './page-navigation.html',
  styleUrl: './page-navigation.scss',
})
export class PageNavigation {
  private injector = inject(Injector);
  private resizeTimer?: ReturnType<typeof setTimeout>;
  private observer?: IntersectionObserver;

  /** Id of the section in the middle of the viewport, `null` outside the listed sections. */
  activeSection = signal<string | null>(null);

  /** Emits when a navigation link was clicked, so the parent can close the mobile menu. */
  @Output() linkClicked = new EventEmitter<void>();

  constructor() {
    // der Header bleibt über alle Routen bestehen: nach jeder Navigation die Sektionen neu beobachten
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() =>
        afterNextRender(() => this.observeSections(), { injector: this.injector }),
      );
  }

  /**
   * Observes the landing page sections with a thin band in the middle of the viewport.
   * Pages without these sections leave the navigation without an active link.
   */
  private observeSections() {
    this.observer?.disconnect();
    this.activeSection.set(null);
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          } else if (this.activeSection() === entry.target.id) {
            this.activeSection.set(null);
          }
        }
      },
      // wie in den Projekten: ein 0px-Band rundet bei krummen Fensterhöhen auf eine negative Höhe
      { rootMargin: '-49% 0px -49% 0px' },
    );
    for (const id of SECTION_IDS) {
      const section = document.getElementById(id);
      if (section) {
        this.observer.observe(section);
      }
    }
  }

  /**
   * Notifies the parent that a link was clicked.
   */
  closeMenu() {
    this.linkClicked.emit();
  }

  /**
   * Marks the page with `is-resizing` while the window is being resized and removes it
   * 200 ms after the last resize event. The header suppresses its transitions meanwhile,
   * so the navigation does not visibly fade when it switches layout at 1200px.
   * Set on `<html>` directly: the class must apply in the same frame as the new layout.
   */
  @HostListener('window:resize')
  onResize() {
    document.documentElement.classList.add('is-resizing');
    clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => {
      document.documentElement.classList.remove('is-resizing');
    }, 200);
  }
}
