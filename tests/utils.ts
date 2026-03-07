import type { APIRequestContext } from '@playwright/test';
import type { Book } from './api/models/book.model';
import { API_BOOKS } from './api/endpoints';

/**
 * Returns the next book id based on the current list of books.
 */
export async function getNextBookId(request: APIRequestContext): Promise<number> {
  const listResp = await request.get(API_BOOKS);
  const currentBooks = (await listResp.json()) as Book[];
  return Math.max(...currentBooks.map((b) => b.id)) + 1;
}

/**
 * Generates a random alphanumeric string of the given length.
 */
export function randomString(length = 10): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}
