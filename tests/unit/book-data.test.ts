import { describe, it, expect, beforeEach } from 'vitest';
import { booksData, addBook, getBooks, getBookById, type Book } from '../../src/lib/books-data';

describe('Books Data Utilities', () => {

  // Reset the in-memory booksData before each test to avoid test interference
  let initialBooks: Book[];
  beforeEach(() => {
    initialBooks = [...booksData];
  });

  it('getBooks should return all books', () => {
    const books = getBooks();
    expect(books).toHaveLength(initialBooks.length);
    expect(books).toEqual(initialBooks);
  });

  it('getBookById should return the correct book', () => {
    const book = getBookById(2);
    expect(book).toBeDefined();
    expect(book?.title).toBe('To Kill a Mockingbird');
  });

  it('getBookById should return undefined for non-existent id', () => {
    const book = getBookById(999);
    expect(book).toBeUndefined();
  });

  it('addBook should add a new book with a unique id', () => {
    const newBookData = {
      title: 'New Book',
      author: 'Author X',
      genre: 'Sci-Fi',
      publishedYear: 2025,
      description: 'A new book for testing',
      isbn: '123-4567890123',
      pages: 200,
      rating: 4.0
    };

    const addedBook = addBook(newBookData);
    expect(addedBook.id).toBeGreaterThan(booksData.length - 1); // unique id
    expect(booksData).toContainEqual(addedBook);

    // Ensure other books are still intact
    expect(getBooks()).toHaveLength(initialBooks.length + 1);
  });
});
