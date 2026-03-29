import { beforeEach, describe, expect, it } from 'vitest';

import { addBook, getBookById, getBooks, resetBooksData } from '@/lib/books-data';

describe('books-data store', () => {
  beforeEach(() => {
    resetBooksData();
  });

  it('returns defensive copies for the collection', () => {
    const books = getBooks();
    books[0].title = 'Mutated Title';

    expect(getBooks()[0].title).toBe('The Great Gatsby');
  });

  it('adds a book with the next identifier', () => {
    const createdBook = addBook({
      title: 'Enterprise QA',
      author: 'Lead Tester',
      genre: 'Non-Fiction',
      publishedYear: 2025,
      description: 'Patterns for reliable automation.',
      isbn: '978-0987654321',
      pages: 320,
      rating: 4.8,
    });

    expect(createdBook.id).toBe(6);
    expect(getBookById(createdBook.id)).toMatchObject({
      title: 'Enterprise QA',
      author: 'Lead Tester',
    });
  });

  it('resets the in-memory state back to the seeded catalog', () => {
    addBook({
      title: 'Transient Book',
      author: 'Test Runner',
      genre: 'Other',
      publishedYear: 2024,
      description: 'Used to verify reset behavior.',
      isbn: '978-1111111111',
      pages: 120,
      rating: 3.5,
    });

    resetBooksData();

    expect(getBooks()).toHaveLength(5);
    expect(getBookById(6)).toBeUndefined();
  });
});
