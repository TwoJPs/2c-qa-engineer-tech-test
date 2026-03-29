import type { APIRequestContext, APIResponse } from '@playwright/test';

export type ApiResponsePayload<T = unknown> = {
  response: APIResponse;
  body: T;
};

export class BooksApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async getBooks() {
    const response = await this.request.get('/api/books');
    return {
      response,
      body: await response.json(),
    } as ApiResponsePayload;
  }

  async getBookById(id: string) {
    const response = await this.request.get(`/api/books/${id}`);
    return {
      response,
      body: await response.json(),
    } as ApiResponsePayload;
  }

  async createBook(payload: Record<string, unknown>) {
    const response = await this.request.post('/api/books', {
      data: payload,
    });

    return {
      response,
      body: await response.json(),
    } as ApiResponsePayload;
  }
}
