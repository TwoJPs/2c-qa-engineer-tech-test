import type { Book } from '@/lib/books-data';

export const createBookInput = (overrides: Partial<Omit<Book, 'id'>> = {}): Omit<Book, 'id'> => ({
  title: 'Unit Test Book',
  author: 'Unit Test Author',
  genre: 'Fiction',
  publishedYear: 2026,
  description: 'A book created for Vitest unit coverage.',
  isbn: '978-0000000001',
  pages: 250,
  rating: 4,
  ...overrides,
});

export const cloneBook = (book: Book): Book => ({ ...book });
