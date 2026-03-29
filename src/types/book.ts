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

export interface CreateBookRequest {
  title: string;
  author: string;
  genre?: string;
  publishedYear?: number;
  description?: string;
  isbn?: string;
  pages?: number;
  rating?: number;
}

export type NormalizedCreateBookRequest = Omit<Book, 'id'>;
