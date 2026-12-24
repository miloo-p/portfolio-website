import { Component, DestroyRef, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { BtnCtaPrimary } from '../../../shared/components/btn-cta-primary/btn-cta-primary';

/** How quickly the versions fade into each other, in seconds: feels instant, but doesn't click. */
const GLIDE_S = 0.03;

/**
 * Listening sample: one recording as it is, with a simulated hearing loss, and with IncuSync on top.
 * Starts with the loudest version: whoever sets the volume there only gets less when switching.
 */
@Component({
  selector: 'app-hearing-sample',
  imports: [BtnCtaPrimary, TranslatePipe],
  templateUrl: './hearing-sample.html',
  styleUrl: './hearing-sample.scss',
})
export class HearingSample {
  /** The versions to choose from: the key of their texts and their recording. */
  readonly versions = [
    { key: 'NORMAL', file: 'incusync-speech.mp3' },
    { key: 'LOSS', file: 'incusync-speech-loss.mp3' },
    { key: 'INCUSYNC', file: 'incusync-speech-boosted.mp3' },
  ];

  /** Index of the version that is heard. */
  readonly selected = signal(0);

  /** Whether the recording is playing, or about to once it is loaded. */
  readonly playing = signal(false);

  /** Created on the first play, because browsers only allow sound after a click. */
  private context?: AudioContext;

  /** Set as soon as the recordings are requested, so they are only loaded once. */
  private loading?: Promise<void>;

  /** One volume control per version. */
  private faders: GainNode[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => void this.context?.close());
  }

  /** Starts or pauses the recording. */
  togglePlay(): void {
    this.playing.update((playing) => !playing);
    this.context ??= new AudioContext();
    void (this.playing() ? this.context.resume() : this.context.suspend());
    this.loading ??= this.load(this.context).catch(() => {
      this.loading = undefined;
      this.playing.set(false);
    });
  }

  /**
   * Fades to another version.
   *
   * @param index - Position in {@link versions}.
   */
  select(index: number): void {
    this.selected.set(index);
    this.faders.forEach((fader, i) =>
      fader.gain.setTargetAtTime(Number(i === index), fader.context.currentTime, GLIDE_S),
    );
  }

  /**
   * Loads all versions and starts them at the same time. Only the selected one is audible,
   * so switching continues at the same word.
   *
   * @param context - Where the versions are played.
   */
  private async load(context: AudioContext): Promise<void> {
    const buffers = await Promise.all(
      this.versions.map(async ({ file }) => {
        const response = await fetch(`assets/audio/${file}`);
        return context.decodeAudioData(await response.arrayBuffer());
      }),
    );

    const start = context.currentTime + GLIDE_S;
    this.faders = buffers.map((buffer, index) => {
      const source = new AudioBufferSourceNode(context, { buffer, loop: true });
      const fader = new GainNode(context, { gain: Number(index === this.selected()) });
      source.connect(fader).connect(context.destination);
      source.start(start);
      return fader;
    });
  }
}
