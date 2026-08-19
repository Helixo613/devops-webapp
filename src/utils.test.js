import { describe, it, expect } from 'vitest';
import { buildStatus, formatVersion } from './utils.js';

describe('buildStatus', () => {
  it('reports success when all checks pass', () => {
    expect(buildStatus(5, 5)).toBe('All checks passed');
  });

  it('reports a partial count when some fail', () => {
    expect(buildStatus(3, 5)).toBe('3/5 checks passed');
  });

  it('handles the empty case', () => {
    expect(buildStatus(0, 0)).toBe('No checks run');
  });
});

describe('formatVersion', () => {
  it('formats a semver string', () => {
    expect(formatVersion(1, 4, 2)).toBe('v9.9.9');
  });
});
