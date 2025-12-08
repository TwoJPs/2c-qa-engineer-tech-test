import { test, expect } from '@playwright/test';
import { StringUtil } from '../../support/utils/string-util';

const stringUtil = new StringUtil();

test.describe('POST /api/books/ enpoint tests', () => {

    test('API-TC-004: Verify POST /api/books endpoint returns success for valid data', { tag: ['@smoke', '@regression', '@api'] }, async ({ request }) => {
        const title = `API Automation ${await stringUtil.randomString(5, 'alpha')} Book`
        const payload = {
            title: title,
            author: "Charan",
            genre: "Fiction",
            publishedYear: await stringUtil.randomIntBetween(1800, 2025),
            description: "API Tes Automation book creation description",
            isbn: `978-${(await stringUtil.randomString(10, 'numeric'))}`,
            pages: await stringUtil.randomIntBetween(100, 1000),
            rating: await stringUtil.randomFloatBetween(1, 5)
        };

        const res = await request.post('/api/books', { data: payload });

        expect(res.status()).toBe(201);

        const body = await res.json();
        expect(body.title).toBe(payload.title);
    });

    test('API-TC-005: Verify POST /api/books endpoint returns 400 when title data is missing', { tag: ['@regression', '@api'] }, async ({ request }) => {
        const payload = {
            author: "Charan",
            genre: "Fiction",
            publishedYear: await stringUtil.randomIntBetween(1800, 2025),
            description: "API Tes Automation book creation description",
            isbn: `978-${(await stringUtil.randomString(10, 'numeric'))}`,
            pages: await stringUtil.randomIntBetween(100, 1000),
            rating: await stringUtil.randomFloatBetween(1, 5)
        };

        const res = await request.post('/api/books', { data: payload });
        expect(res.status()).toBe(400);
        const body = await res.json();
        expect(body.error).toBe('Title and author are required');
    });

    test('API-TC-006: Verify POST /api/books endpoint returns 400 when author data is missing', { tag: ['@regression', '@api'] }, async ({ request }) => {
        const title = `API Automation ${await stringUtil.randomString(5, 'alpha')} Book`
        const payload = {
            title: title,
            genre: "Fiction",
            publishedYear: await stringUtil.randomIntBetween(1800, 2025),
            description: "API Tes Automation book creation description",
            isbn: `978-${(await stringUtil.randomString(10, 'numeric'))}`,
            pages: await stringUtil.randomIntBetween(100, 1000),
            rating: await stringUtil.randomFloatBetween(1, 5)
        };

        const res = await request.post('/api/books', { data: payload });
        expect(res.status()).toBe(400);
        const body = await res.json();
        expect(body.error).toBe('Title and author are required');
    });
});