import { Component, DestroyRef, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { BtnCtaPrimary } from '../../../shared/components/btn-cta-primary/btn-cta-primary';
import { NAL_R_DB } from '../infographics/plot';
import { impulseResponse } from './impulse-response';

/** Left ear of the example audiogram in dB HL, one per octave from 125 Hz up; 16 kHz repeats the last value. */
const HEARING_LOSS_DB = [10, 10, 15, 30, 45, 60, 65, 65];

/** How quickly the versions fade into each other, in seconds: feels instant, but doesn't click. */
const GLIDE_S = 0.03;

/**
 * The versions to compare, each as a level curve in dB from 125 Hz to 16 kHz.
 * The pre-amp is left out, it would only make the last version quieter overall.
 */
export const VERSIONS = [
  { key: 'NORMAL', levelsDb: HEARING_LOSS_DB.map(() => 0) },
  { key: 'LOSS', levelsDb: HEARING_LOSS_DB.map((loss) => -loss) },
  { key: 'INCUSYNC', levelsDb: HEARING_LOSS_DB.map((loss, octave) => NAL_R_DB[octave] - loss) },
];

/** The parts of the signal path that are needed after it is built. */
interface AudioChain {
  context: AudioContext;
  player: HTMLAudioElement;
  faders: GainNode[];
}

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
  /** The versions to choose from. */
  readonly versions = VERSIONS;

  /** Index of the version that is heard. */
  readonly selected = signal(0);

  /** Whether the recording is playing right now. */
  readonly playing = signal(false);

  /** The signal path; built on the first play, because browsers only allow sound after a click. */
  private chain?: AudioChain;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.chain?.player.pause();
      void this.chain?.context.close();
    });
  }

  /** Starts or pauses the recording. */
  togglePlay(): void {
    this.chain ??= this.createChain();
    const { context, player } = this.chain;
    if (this.playing()) {
      player.pause();
      return;
    }
    void context.resume();
    player.play().catch(() => this.playing.set(false));
  }

  /**
   * Fades to another version.
   *
   * @param index - Position in {@link versions}.
   */
  select(index: number): void {
    this.selected.set(index);
    this.chain?.faders.forEach((fader, i) =>
      fader.gain.setTargetAtTime(Number(i === index), fader.context.currentTime, GLIDE_S),
    );
  }

  /**
   * Builds the signal path: the recording runs through all versions at once, only one is audible.
   *
   * @returns The new signal path.
   */
  private createChain(): AudioChain {
    const context = new AudioContext();
    const player = new Audio('assets/audio/incusync-speech.mp3');
    player.loop = true;
    player.onplay = () => this.playing.set(true);
    player.onpause = () => this.playing.set(false);

    const source = context.createMediaElementSource(player);
    const faders = VERSIONS.map(({ levelsDb }, index) => {
      const response = impulseResponse(levelsDb, context.sampleRate);
      const buffer = context.createBuffer(1, response.length, context.sampleRate);
      buffer.copyToChannel(response, 0);
      const filter = new ConvolverNode(context, { buffer, disableNormalization: true });
      const fader = new GainNode(context, { gain: Number(index === this.selected()) });
      source.connect(filter).connect(fader).connect(context.destination);
      return fader;
    });

    return { context, player, faders };
  }
}
