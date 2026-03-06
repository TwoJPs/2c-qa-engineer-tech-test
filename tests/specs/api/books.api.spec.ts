import { test, expect } from '../../fixtures/baseTest';

test.describe('@smoke @sanity @regression API: Books', () => {
  test('@smoke GET /api/books returns 200 and array', async ({ request }) => {
    const res = await request.get('/api/books');
    expect(res.status()).toBe(200);
    expect(Array.isArray(await res.json())).toBe(true);
  });

  test('@sanity POST /api/books returns 400 when title/author missing', async ({ request }) => {
    const res = await request.post('/api/books', { data: { title: '', author: '' } });
    expect(res.status()).toBe(400);
    expect(await res.json()).toEqual({ error: 'Title and author are required' });
  });

  test('@sanity POST /api/books returns 400 for invalid JSON', async ({ request }) => {
    const res = await request.post('/api/books', {
      headers: { 'Content-Type': 'application/json' },
      data: '}{ invalid json',
    });
    expect(res.status()).toBe(400);
    expect(await res.json()).toEqual({ error: 'Invalid JSON' });
  });

  test('@regression GET /api/books/:id returns 404 for missing book', async ({ request }) => {
    const res = await request.get('/api/books/999999');
    expect(res.status()).toBe(404);
    expect(await res.json()).toBeTruthy();
  });

  test('@regression Roundtrip POST then GET by id returns created book', async ({ request }) => {
    const payload = { title: `Roundtrip ${Date.now()}`, author: 'Roundtrip Author', pages: 10 };
    const createRes = await request.post('/api/books', { data: payload });
    expect(createRes.status()).toBe(201);

    const created = await createRes.json();
    const getRes = await request.get(`/api/books/${created.id}`);
    expect(getRes.status()).toBe(200);
  });
});
