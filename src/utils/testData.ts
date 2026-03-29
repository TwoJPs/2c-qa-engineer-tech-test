import { Book } from '@/lib/books-data';

export function generateBookData(): Omit<Book, 'id'> {
  const random = Math.floor(Math.random() * 10000);

  return {
    title: `Test Book ${random}`,
    author: `Author ${random}`,
    genre: 'Fiction',
    publishedYear: 2024,
    description: 'Test description',   // ✅ REQUIRED
    isbn: `${random}123456`,
    pages: 200,
    rating: 4.5
  };
}