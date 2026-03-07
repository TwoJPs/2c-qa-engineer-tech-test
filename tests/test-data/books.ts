import type { Book } from '../api/models/book.model';

/**
 * Test fixture data representing the initial set of books returned by the API.
 */
export const initialBooks: Book[] = [
  {
    id: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Classic',
    publishedYear: 1925,
    description:
      "A story of decadence and excess, Gatsby explores the darker aspects of the Jazz Age, and in its characters' inability to achieve their dreams, it creates a portrait of the American Dream itself.",
    isbn: '978-0743273565',
    pages: 180,
    rating: 4.2,
  },
  {
    id: 2,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Classic',
    publishedYear: 1960,
    description:
      'The story of young Scout Finch and her father Atticus in a racially divided Alabama town during the Great Depression.',
    isbn: '978-0446310789',
    pages: 281,
    rating: 4.3,
  },
  {
    id: 3,
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian',
    publishedYear: 1949,
    description:
      'A dystopian social science fiction novel and cautionary tale about totalitarianism.',
    isbn: '978-0451524935',
    pages: 328,
    rating: 4.1,
  },
  {
    id: 4,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    publishedYear: 1813,
    description:
      'The story follows the emotional development of Elizabeth Bennet, who learns the error of making hasty judgments.',
    isbn: '978-0141439518',
    pages: 432,
    rating: 4.4,
  },
  {
    id: 5,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    publishedYear: 1937,
    description:
      'A fantasy novel about the adventures of Bilbo Baggins, a hobbit who embarks on a quest to reclaim a dwarf kingdom.',
    isbn: '978-0547928241',
    pages: 366,
    rating: 4.5,
  },
];

/**
 * Payload to create a new book via POST /api/books.
 */
export const newBookPayloadAPI: Omit<Book, 'id'> = {
  title: 'Test Book Title',
  author: 'Test Author',
  genre: 'Fiction',
  publishedYear: 2024,
  description: 'A test book used to validate POST /api/books behavior.',
  isbn: '978-1234567890',
  pages: 300,
  rating: 4.5,
};

/**
 * Minimal payload with only required fields for POST /api/books.
 */
export const requiredFieldsBookPayload: Pick<Book, 'title' | 'author'> = {
  title: 'Minimal Book',
  author: 'Required Only',
};

export const newBookDetailsUI = {
  title: 'Test Book Title',
  author: 'Test Author',
  genre: 'Fiction',
  publishedYear: 2024,
  description: 'A test book used to validate POST /api/books behavior.',
  isbn: '978-1234567890',
  pages: 300,
  rating: 4.5,
};

