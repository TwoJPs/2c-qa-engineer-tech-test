import { describe, it, expect } from 'vitest';
import { validateBook } from '../../lib/validation';

describe('[sanity] validateBook utility', () => {
  it('[sanity] returns errors when required fields missing', () => {
    expect(validateBook({ title: '', author: '' })).toEqual([
      'Title is required',
      'Author is required',
    ]);
  });

  it('[smoke] returns empty array when valid', () => {
    expect(validateBook({ title: 'A', author: 'B' })).toEqual([]);
  });
});
