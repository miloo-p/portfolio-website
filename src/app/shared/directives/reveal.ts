import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input } from '@angular/core';

export type RevealVariant = '' | 'left' | 'right' | 'pop' | 'fade' | 'stagger';

/**
 * Fades the host element in once it scrolls into view. Animations live in styles/utils/_reveal.scss.
 */
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[attr.data-reveal]': 'appReveal() || null',
  },
})
export class Reveal implements OnDestroy {
  readonly appReveal = input<RevealVariant>('');

  private readonly el = inject<ElementRef<Element>>(ElementRef);
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      const el = this.el.nativeElement;
      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          el.classList.add('is-visible');
          this.observer?.disconnect();
        },
        { rootMargin: '0px 0px -10% 0px' },
      );
      this.observer.observe(el);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
