import { describe, it, expect, beforeEach } from 'vitest';
import { addBook, getBooks, getBookById, resetBooks, booksData } from '../books-data';

describe('books-data', () => {
  beforeEach(() => {
    resetBooks();
  });

  describe('getBooks', () => {
    it('should return all books', () => {
      const books = getBooks();
      expect(books).toHaveLength(5);
      expect(books[0].title).toBe('The Great Gatsby');
    });
  });

  describe('getBookById', () => {
    it('should return book by valid id', () => {
      const book = getBookById(1);
      expect(book).toBeDefined();
      expect(book?.title).toBe('The Great Gatsby');
    });

    it('should return undefined for invalid id', () => {
      const book = getBookById(999);
      expect(book).toBeUndefined();
    });
  });

  describe('addBook', () => {
    it('should add new book with correct id', () => {
      const newBook = addBook({
        title: 'Test Book',
        author: 'Test Author',
        genre: 'Fiction',
        publishedYear: 2024,
        description: 'Test description',
        isbn: '123-456',
        pages: 200,
        rating: 4.5
      });

      expect(newBook.id).toBe(6);
      expect(newBook.title).toBe('Test Book');
      expect(getBooks()).toHaveLength(6);
    });

    it('should handle empty array - BUG-004', () => {
      booksData.length = 0;
      
      const newBook = addBook({
        title: 'First Book',
        author: 'Author',
        genre: 'Fiction',
        publishedYear: 2024,
        description: 'Description',
        isbn: '123',
        pages: 100,
        rating: 4.0
      });

      expect(newBook.id).not.toBe(-Infinity);
      expect(typeof newBook.id).toBe('number');
    });
  });

  describe('resetBooks', () => {
    it('should reset books to initial state', () => {
      addBook({
        title: 'Extra Book',
        author: 'Extra Author',
        genre: 'Fiction',
        publishedYear: 2024,
        description: 'Extra',
        isbn: '999',
        pages: 100,
        rating: 4.0
      });

      expect(getBooks()).toHaveLength(6);
      
      resetBooks();
      
      expect(getBooks()).toHaveLength(5);
    });
  });
});
