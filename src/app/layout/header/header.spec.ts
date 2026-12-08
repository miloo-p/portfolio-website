import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { Header } from './header';
import { FakeIntersectionObserver } from '../../../testing/fake-intersection-observer';

describe('Header language switch', () => {
  beforeEach(() => {
    FakeIntersectionObserver.install();
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideTranslateService({ lang: 'de' })],
    });
  });

  async function render() {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const buttons = fixture.nativeElement.querySelectorAll(
      '.header__translate button',
    ) as NodeListOf<HTMLButtonElement>;
    return { fixture, de: buttons[0], en: buttons[1] };
  }

  it('starts in German with the German button pressed', async () => {
    const { de, en } = await render();
    expect(document.documentElement.lang).toBe('de');
    expect(de.getAttribute('aria-pressed')).toBe('true');
    expect(en.getAttribute('aria-pressed')).toBe('false');
  });

  it('switches to English, updates <html lang> and remembers the choice', async () => {
    const { fixture, de, en } = await render();
    en.click();
    await fixture.whenStable();

    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('language')).toBe('en');
    expect(en.getAttribute('aria-pressed')).toBe('true');
    expect(de.getAttribute('aria-pressed')).toBe('false');
  });

  it('restores the saved language on the next visit', async () => {
    localStorage.setItem('language', 'en');
    const { fixture } = await render();
    expect(fixture.componentInstance.currentLanguage()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });
});
