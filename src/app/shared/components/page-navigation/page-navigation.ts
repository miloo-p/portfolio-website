import { Component, HostListener, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Section navigation used in the header and the mobile menu.
 */
@Component({
  selector: 'app-page-navigation',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './page-navigation.html',
  styleUrl: './page-navigation.scss',
})
export class PageNavigation {
  private resizeTimer?: ReturnType<typeof setTimeout>;

  /** Emits when a navigation link was clicked, so the parent can close the mobile menu. */
  @Output() linkClicked = new EventEmitter<void>();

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
