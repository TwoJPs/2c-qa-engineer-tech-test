import { beforeEach, describe, expect, it } from 'vitest';
import { addBook, booksData, getBookById, getBooks } from '@/lib/books-data';
import { cloneBook, createBookInput } from './book-test-data';

const initialBooks = booksData.map(cloneBook);

describe('books-data helpers', () => {
  beforeEach(() => {
    booksData.splice(0, booksData.length, ...initialBooks.map(cloneBook));
  });

  it('returns the seeded book list', () => {
    expect(getBooks()).toHaveLength(5);
  });

  it('includes expected seeded titles', () => {
    const titles = getBooks().map(book => book.title);

    expect(titles).toContain('The Great Gatsby');
    expect(titles).toContain('1984');
    expect(titles).toContain('The Hobbit');
  });

  it('finds a book by an existing id', () => {
    const book = getBookById(3);

    expect(book).toMatchObject({
      id: 3,
      title: '1984',
      author: 'George Orwell',
    });
  });

  it('returns undefined for an unknown id', () => {
    expect(getBookById(999)).toBeUndefined();
  });

  it('adds a book with the next available id', () => {
    const newBook = addBook(createBookInput());

    expect(newBook.id).toBe(6);
  });

  it('adds the new book to the stored collection', () => {
    const newBook = addBook(createBookInput({ title: 'Stored Unit Book' }));

    expect(getBooks()).toHaveLength(6);
    expect(getBooks()).toContainEqual(newBook);
  });

  it('preserves the supplied book fields when adding a book', () => {
    const input = createBookInput({
      title: 'Preserved Fields',
      author: 'Field Tester',
      genre: 'Science Fiction',
      publishedYear: 2024,
      pages: 410,
      rating: 4.5,
    });

    const newBook = addBook(input);

    expect(newBook).toMatchObject(input);
  });

  it('increments ids when adding multiple books', () => {
    const firstBook = addBook(createBookInput({ title: 'First Added Book' }));
    const secondBook = addBook(createBookInput({ title: 'Second Added Book' }));

    expect(firstBook.id).toBe(6);
    expect(secondBook.id).toBe(7);
  });

  it('can retrieve a newly added book by id', () => {
    const newBook = addBook(createBookInput({ title: 'Retrievable Unit Book' }));

    expect(getBookById(newBook.id)).toEqual(newBook);
  });

  it('keeps seeded books available after adding a new book', () => {
    addBook(createBookInput({ title: 'Additional Unit Book' }));

    expect(getBookById(1)?.title).toBe('The Great Gatsby');
    expect(getBookById(5)?.title).toBe('The Hobbit');
  });
});
