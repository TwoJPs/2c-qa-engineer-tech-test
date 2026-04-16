import type { Page } from '@playwright/test';
import { API_ERROR_MESSAGES, BOOK_GENRES, BOOK_TITLES } from './constants';
import type { ApiBook } from './types';

export const defaultBooks: ApiBook[] = [
  {
    id: 1,
    title: BOOK_TITLES.greatGatsby,
    author: 'F. Scott Fitzgerald',
    genre: BOOK_GENRES.classic,
    publishedYear: 1925,
    description: 'A story of decadence and excess...',
    isbn: '978-0743273565',
    pages: 180,
    rating: 4.2,
  },
];

export const getDefaultBooks = (): ApiBook[] => defaultBooks.map(book => ({ ...book }));

export function createMockBooks(count: number): ApiBook[] {
  return Array.from({ length: count }, (_, index) => {
    const bookNumber = index + 1;

    return {
      id: bookNumber,
      title: `Mock Book ${bookNumber}`,
      author: `Author ${bookNumber}`,
      genre: bookNumber % 2 === 0 ? BOOK_GENRES.fiction : BOOK_GENRES.classic,
      publishedYear: 2000 + (index % 20),
      description: `Generated mock book description for book ${bookNumber}.`,
      isbn: `978000000${bookNumber.toString().padStart(4, '0')}`,
      pages: 100 + bookNumber,
      rating: Number((3 + (index % 3) * 0.5).toFixed(1)),
    };
  });
}

const jsonResponse = (body: unknown, status = 200) => ({
  status,
  contentType: 'application/json',
  body: JSON.stringify(body),
});

export async function interceptGetBooks(page: Page, books: ApiBook[] = getDefaultBooks()): Promise<void> {
  await page.route('**/api/books', route => {
    if (route.request().method() !== 'GET') {
      return route.fallback();
    }

    route.fulfill(jsonResponse(books));
  });
}

export async function interceptGetBookById(page: Page, books: ApiBook[] = getDefaultBooks()): Promise<void> {
  await page.route('**/api/books/*', route => {
    if (route.request().method() !== 'GET') {
      return route.fallback();
    }

    const url = new URL(route.request().url());
    const idString = url.pathname.split('/').pop() ?? '';
    const id = Number(idString);

    const book = books.find(item => item.id === id);

    if (!book) {
      return route.fulfill(jsonResponse({ error: 'Book not found' }, 404));
    }

    route.fulfill(jsonResponse(book));
  });
}

export async function interceptPostBook(page: Page, books: ApiBook[] = getDefaultBooks()): Promise<void> {
  await page.route('**/api/books', async route => {
    if (route.request().method() !== 'POST') {
      return route.fallback();
    }

    const request = route.request();
    const postData = request.postData() ?? '{}';
    let body: Partial<ApiBook> = {};

    try {
      body = JSON.parse(postData) as Partial<ApiBook>;
    } catch {
      return route.fulfill(jsonResponse({ error: API_ERROR_MESSAGES.invalidJson }, 400));
    }

    if (!body.title || !body.author) {
      return route.fulfill(jsonResponse({ error: API_ERROR_MESSAGES.titleAndAuthorRequired }, 400));
    }

    const nextId = Math.max(0, ...books.map(book => book.id)) + 1;
    const newBook: ApiBook = {
      id: nextId,
      title: body.title,
      author: body.author,
      genre: body.genre ?? BOOK_GENRES.fiction,
      publishedYear: Number(body.publishedYear ?? new Date().getFullYear()),
      description: body.description ?? 'No description provided.',
      isbn: body.isbn ?? 'N/A',
      pages: Number(body.pages ?? 0),
      rating: Number(body.rating ?? 0),
    };

    books.push(newBook);
    route.fulfill(jsonResponse(newBook, 201));
  });
}

export async function interceptPostBookThenRejectDuplicate(page: Page, firstBook: ApiBook): Promise<void> {
  let postCount = 0;

  await page.route('**/api/books', async route => {
    if (route.request().method() !== 'POST') {
      return route.fallback();
    }

    postCount += 1;

    if (postCount === 1) {
      await route.fulfill(jsonResponse(firstBook, 201));
      return;
    }

    await route.fulfill(jsonResponse({ error: API_ERROR_MESSAGES.duplicateIsbn }, 409));
  });
}

export async function interceptBooksApi(page: Page, books: ApiBook[] = getDefaultBooks()): Promise<void> {
  await interceptGetBookById(page, books);
  await interceptPostBook(page, books);
  await interceptGetBooks(page, books);
}
