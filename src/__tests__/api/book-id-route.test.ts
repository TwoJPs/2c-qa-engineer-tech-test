import { describe, it, expect } from 'vitest';
import { GET } from '../../app/api/books/[id]/route';

describe('[regression] Unit: /api/books/[id] route', () => {
  it('[sanity] returns 404 for missing book', async () => {
    const req = new Request('http://localhost/api/books/999999');
    const res = await GET(req as any, { params: Promise.resolve({ id: '999999' }) } as any);

    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: 'Book not found' });
  });

  it('[regression] returns 404 for non-numeric id', async () => {
    const req = new Request('http://localhost/api/books/abc');
    const res = await GET(req as any, { params: Promise.resolve({ id: 'abc' }) } as any);

    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: 'Book not found' });
  });
});
