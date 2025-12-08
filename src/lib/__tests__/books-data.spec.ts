import { beforeEach, describe, expect, it } from 'vitest';
import { booksData, getBooks, getBookById, addBook } from '../books-data';

const originalBooks = JSON.parse(JSON.stringify(booksData));

describe('books-data helpers', () => {
  beforeEach(() => {
    booksData.length = 0;
    booksData.push(...JSON.parse(JSON.stringify(originalBooks)));
  });

  it('getBooks returns an array of books', () => {
    const all = getBooks();
    expect(Array.isArray(all)).toBe(true);
    expect(all.length).toBeGreaterThanOrEqual(1);
  });

  it('getBookById returns the correct book for an existing id', () => {
    const book = getBookById(1);
    expect(book).toBeDefined();
    expect(book?.title).toBe('The Great Gatsby');
  });

  it('getBookById returns undefined for a missing id', () => {
    const book = getBookById(99999);
    expect(book).toBeUndefined();
  });

  it('addBook appends a new book and assigns an incremented id', () => {
    const beforeCount = getBooks().length;
    const maxIdBefore = Math.max(...getBooks().map(b => b.id));

    const newBook = addBook({
      title: 'Test Driven Development',
      author: 'Kent Beck',
      genre: 'Programming',
      publishedYear: 2003,
      description: 'A book about TDD',
      isbn: '978-0321146533',
      pages: 240,
      rating: 4.0
    });

    expect(newBook).toBeDefined();
    expect(newBook.id).toBe(maxIdBefore + 1);

    const after = getBooks();
    expect(after.length).toBe(beforeCount + 1);
    expect(after.some(b => b.title === 'Test Driven Development')).toBe(true);
  });
});
