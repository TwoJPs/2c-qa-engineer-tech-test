import { test, expect } from '@playwright/test';

test.describe('GET /api/books enpoint tests', () => {
    test('API-TC-001: Verify GET /api/books endpoint returns success and all books in the response', { tag: ['@smoke', '@regression', '@api'] }, async ({ request }) => {
        const response = await request.get('/api/books');
        expect(response.status()).toBe(200);
        const books = await response.json();
        expect(Array.isArray(books)).toBe(true);
    });
});