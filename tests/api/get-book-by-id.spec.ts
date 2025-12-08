import { test, expect } from '@playwright/test';
import { StringUtil } from '../../support/utils/string-util';
import { Book, booksData } from '@/lib/books-data';

let stringUtil: StringUtil;
let book: Book;

test.beforeEach('Before Each Sceanrio', async () => {
    stringUtil = new StringUtil();
    book = booksData[await stringUtil.getRandomValue(booksData.length)];
});

test.describe('GET /api/books/{id} enpoint tests', () => {

    test('API-TC-002: Verify GET /api/books/{id} endpoint returns success and book details in the response for valid book id', { tag: ['@smoke', '@regression', '@api'] }, async ({ request }) => {
        const response = await request.get(`/api/books/${book.id}`);
        expect(response.status()).toBe(200);
        const bookDetails = await response.json();
        expect(bookDetails.id).toEqual(book.id);
        expect(bookDetails.title).toEqual(book.title);
        expect(bookDetails.author).toEqual(book.author);
        expect(bookDetails.genre).toEqual(book.genre);
        expect(bookDetails.isbn).toEqual(book.isbn);
        expect(bookDetails.pages).toEqual(book.pages);
        expect(bookDetails.rating).toEqual(book.rating);
        expect(bookDetails.description).toEqual(book.description);
    });

    test('API-TC-003: Verify GET /api/books/{id}  endpoint returns 404 for invalid book id', { tag: ['@regression', '@api'] }, async ({ request }) => {
        const response = await request.get(`/api/books/12345678`);
        expect(response.status()).toBe(404);
        const body = await response.json();
        expect(body.error).toEqual('Book not found');

    });
});