import { describe, expect, it } from 'vitest';
import { VERSIONS } from './hearing-sample';
import { impulseResponse } from './impulse-response';

const SAMPLE_RATE = 44100;

/** Level in dB that the filter lets through at one frequency. */
const measureDb = (response: Float32Array, frequency: number) => {
  let real = 0;
  let imaginary = 0;
  response.forEach((value, sample) => {
    const angle = (2 * Math.PI * frequency * sample) / SAMPLE_RATE;
    real += value * Math.cos(angle);
    imaginary -= value * Math.sin(angle);
  });
  return 20 * Math.log10(Math.hypot(real, imaginary));
};

describe('impulseResponse', () => {
  it.each(VERSIONS)('follows the level curve of $key within 1 dB', ({ levelsDb }) => {
    const response = impulseResponse(levelsDb, SAMPLE_RATE);

    levelsDb.forEach((level, octave) => {
      expect(Math.abs(measureDb(response, 125 * 2 ** octave) - level)).toBeLessThan(1);
    });
  });

  it('never makes a version louder than the recording', () => {
    expect(Math.max(...VERSIONS.flatMap(({ levelsDb }) => levelsDb))).toBe(0);
  });
});
