import { describe, expect, it } from 'vitest';

import { getCurrentYear, parseBookId, validateCreateBookRequest } from '@/lib/book-validation';

describe('validateCreateBookRequest', () => {
  it('rejects whitespace-only required fields', () => {
    expect(
      validateCreateBookRequest({
        title: '   ',
        author: '   ',
      }),
    ).toEqual({
      ok: false,
      error: 'Title and author are required',
    });
  });

  it('applies defaults while preserving valid optional values', () => {
    expect(
      validateCreateBookRequest({
        title: ' Domain-Driven Testing ',
        author: ' QA Architect ',
        rating: 4.6,
      }),
    ).toEqual({
      ok: true,
      data: {
        title: 'Domain-Driven Testing',
        author: 'QA Architect',
        genre: 'Unknown',
        publishedYear: getCurrentYear(),
        description: 'No description available.',
        isbn: 'N/A',
        pages: 0,
        rating: 4.6,
      },
    });
  });

  it('rejects invalid numeric values', () => {
    expect(
      validateCreateBookRequest({
        title: 'Reliable Systems',
        author: 'Engineer',
        rating: 7,
      }),
    ).toEqual({
      ok: false,
      error: 'Rating must be a number between 0 and 5',
    });
  });
});

describe('parseBookId', () => {
  it('accepts positive integer identifiers', () => {
    expect(parseBookId('42')).toBe(42);
  });

  it('rejects malformed identifiers', () => {
    expect(parseBookId('not-a-number')).toBeNull();
    expect(parseBookId('12abc')).toBeNull();
    expect(parseBookId('0')).toBeNull();
  });
});
