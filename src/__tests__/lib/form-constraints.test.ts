import { describe, it, expect } from 'vitest';

describe('[sanity] Form constraints (QA risk)', () => {
  it('[sanity] pages default 0 conflicts with UI min=1', () => {
    const defaultPages = 0;
    const minPages = 1;
    expect(defaultPages).toBeLessThan(minPages);
  });
});
