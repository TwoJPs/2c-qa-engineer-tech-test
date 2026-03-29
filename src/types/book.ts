export interface Book {
  id?: number; // optional (comes from backend)
  title: string;
  author: string;
  genre?: string;
  publishedYear?: number;
  description?: string;
  isbn?: string;
  pages?: number;
  rating?: number;
} 