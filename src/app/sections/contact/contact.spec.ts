import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { Contact } from './contact';
import { FakeIntersectionObserver } from '../../../testing/fake-intersection-observer';

describe('Contact', () => {
  let component: Contact;
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    FakeIntersectionObserver.install();
    fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideTranslateService()],
    });
    const fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => vi.unstubAllGlobals());

  function fillValidForm() {
    component.contactForm.setValue({
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      message: 'Hallo, ich habe eine Frage.',
      privacy: true,
      website: '',
    });
  }

  it('is invalid until every required field and the consent are filled', () => {
    expect(component.contactForm.valid).toBe(false);
    fillValidForm();
    expect(component.contactForm.valid).toBe(true);
    component.contactForm.controls.privacy.setValue(false);
    expect(component.contactForm.valid).toBe(false);
  });

  it('does not send an invalid form and shows its errors', async () => {
    await component.onSubmit();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(component.hasVisibleError('email')).toBe(true);
  });

  it('sends the form once, shows success and resets it', async () => {
    fetchMock.mockResolvedValue(new Response('{"status":"success"}', { status: 200 }));
    fillValidForm();

    const first = component.onSubmit();
    const second = component.onSubmit(); // Doppelklick während des Sendens
    expect(component.isSending()).toBe(true);
    await Promise.all([first, second]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
    });
    expect(component.showSuccessMessage()).toBe(true);
    expect(component.isSending()).toBe(false);
    expect(component.contactForm.value.firstName).toBeNull();
  });

  it('shows an error when the server rejects the message', async () => {
    fetchMock.mockResolvedValue(new Response('{"status":"error"}', { status: 500 }));
    fillValidForm();
    await component.onSubmit();
    expect(component.showErrorMessage()).toBe(true);
    expect(component.isSending()).toBe(false);
  });

  it('pretends to send when the honeypot is filled, without a request', async () => {
    fillValidForm();
    component.contactForm.controls.website.setValue('https://spam.example');
    await component.onSubmit();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(component.showSuccessMessage()).toBe(true);
  });
});
