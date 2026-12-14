import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Reveal } from './reveal';
import { FakeIntersectionObserver } from '../../../testing/fake-intersection-observer';
import { beforeEach, describe, expect, it } from 'vitest';

@Component({
  imports: [Reveal],
  template: `<div appReveal="left">Inhalt</div>`,
})
class Host {}

describe('Reveal', () => {
  beforeEach(() => FakeIntersectionObserver.install());

  async function render() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    return fixture.nativeElement.querySelector('div') as HTMLElement;
  }

  it('marks the host as reveal element with its variant', async () => {
    const el = await render();
    expect(el.classList).toContain('reveal');
    expect(el.dataset['reveal']).toBe('left');
  });

  it('shows the element once it scrolls into view and stops observing', async () => {
    const el = await render();
    const observer = FakeIntersectionObserver.instances[0];

    observer.trigger(false);
    expect(el.classList).not.toContain('is-visible');

    observer.trigger(true);
    expect(el.classList).toContain('is-visible');
    expect(observer.targets.size).toBe(0);
  });
});
