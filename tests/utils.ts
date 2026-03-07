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

