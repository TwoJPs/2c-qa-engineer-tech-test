import { describe, it, expect } from 'vitest';
import { GET, POST } from '../../app/api/books/route';

describe('[regression] Unit: /api/books route', () => {
  it('[smoke] GET returns 200 and array', async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    expect(Array.isArray(await res.json())).toBe(true);
  });

  it('[sanity] POST returns 400 when title/author missing', async () => {
    const req = new Request('http://localhost/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: '', author: '' }),
    });

    const res = await POST(req as any);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Title and author are required' });
  });

  it('[regression] POST returns 400 for invalid JSON', async () => {
    const req = new Request('http://localhost/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '}{ invalid json',
    });

    const res = await POST(req as any);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Invalid JSON' });
  });

  it('[sanity] POST returns 201 for valid payload', async () => {
    const payload = { title: `Unit Book ${Date.now()}`, author: 'Unit Author', pages: 10 };
    const req = new Request('http://localhost/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const res = await POST(req as any);
    expect(res.status).toBe(201);
    const created = await res.json();
    expect(created.title).toBe(payload.title);
    expect(created.author).toBe(payload.author);
    expect(created.id).toBeTruthy();
  });
});
