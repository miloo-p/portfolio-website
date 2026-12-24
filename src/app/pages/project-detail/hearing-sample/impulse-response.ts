/** Length of the filter in samples: about 23 ms at 44.1 kHz, enough to follow the curve from 250 Hz up. */
const LENGTH = 1024;

/**
 * Reads a level curve at any frequency, with straight lines between the octaves like GraphicEQ.
 *
 * @param levelsDb - Levels in dB, one per octave from 125 Hz up.
 * @param frequency - Frequency in Hz. Outside of the curve, the nearest level counts.
 * @returns The level in dB.
 */
function levelAt(levelsDb: number[], frequency: number): number {
  const octave = Math.min(Math.max(Math.log2(frequency / 125), 0), levelsDb.length - 1);
  const below = levelsDb[Math.floor(octave)];
  const above = levelsDb[Math.ceil(octave)];
  return below + (above - below) * (octave % 1);
}

/**
 * Turns a level curve into a filter for a `ConvolverNode` (frequency sampling with a Hann window).
 * All filters delay the sound equally, so switching between them does not jump.
 *
 * @param levelsDb - Levels in dB, one per octave from 125 Hz up.
 * @param sampleRate - Sample rate of the audio context in Hz.
 * @returns The impulse response.
 */
export function impulseResponse(levelsDb: number[], sampleRate: number): Float32Array<ArrayBuffer> {
  const half = LENGTH / 2;
  const factors = Array.from(
    { length: half },
    (_, bin) => 10 ** (levelAt(levelsDb, (bin * sampleRate) / LENGTH) / 20),
  );

  return Float32Array.from({ length: LENGTH }, (_, sample) => {
    const angle = (2 * Math.PI * (sample - half)) / LENGTH;
    const sum = factors.reduce(
      (total, factor, bin) => total + (bin ? 2 : 1) * factor * Math.cos(bin * angle),
      0,
    );
    return (sum / LENGTH) * (0.5 + 0.5 * Math.cos(angle));
  });
}
