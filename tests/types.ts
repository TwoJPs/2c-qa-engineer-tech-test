export interface ApiBook {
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

export interface NewBookData {
  title: string;
  author: string;
  genre: string;
  publishedYear: string;
  pages: string;
  isbn: string;
  rating: string;
  description: string;
}
