export type BookInput = {
  title: string;
  author: string;
  genre?: string;
  publishedYear?: number;
  description?: string;
  isbn?: string;
  pages: number;
  rating?: number;
};

export class BookBuilder {
  private data: BookInput = {
    title: `QA Book ${Date.now()}`,
    author: `QA Author ${Date.now()}`,
    genre: 'Fiction',
    publishedYear: new Date().getFullYear(),
    description: 'Test description',
    isbn: `ISBN-${Date.now()}`,
    pages: 1,
    rating: 4.2,
  };

  withTitle(title: string) { this.data.title = title; return this; }
  withAuthor(author: string) { this.data.author = author; return this; }
  withPages(pages: number) { this.data.pages = pages; return this; }
  missingTitle() { this.data.title = ''; return this; }
  missingAuthor() { this.data.author = ''; return this; }

  build() { return { ...this.data }; }
}
