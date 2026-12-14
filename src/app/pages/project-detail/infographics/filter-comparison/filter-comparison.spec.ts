import { describe, expect, it } from 'vitest';
import { pkChainDb } from './filter-comparison';

describe('pkChainDb', () => {
  it('hits the targets at the calculated points', () => {
    expect(pkChainDb(4)).toBeCloseTo(22.5, 1);
    expect(pkChainDb(5)).toBeCloseTo(30, 1);
    expect(pkChainDb(6)).toBeCloseTo(30, 1);
  });

  it('sags to 24 dB at 6 kHz, as measured in the field test', () => {
    expect(Math.round(pkChainDb(Math.log2(6000 / 125)))).toBe(24);
  });
});
