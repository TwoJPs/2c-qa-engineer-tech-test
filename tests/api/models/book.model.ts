/**
 * Book type matching the API response shape for `/api/books`.
 */
export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  description: string;
  isbn: string;
  pages: number;
  rating: number;
}
