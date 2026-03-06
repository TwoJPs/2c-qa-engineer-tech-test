import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

import BookDetail from '../../app/book/[id]/page';

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: any) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

vi.mock('next/navigation', () => ({
  useParams: () => ({ id: '1' }),
}));

describe('[sanity] BookDetail component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('[smoke] shows loading initially', () => {
    (globalThis.fetch as any) = vi.fn(() => new Promise(() => {}));
    render(<BookDetail />);
    expect(screen.getByText('Loading book details...')).toBeInTheDocument();
  });

  it('[sanity] renders book detail on success', async () => {
    (globalThis.fetch as any) = vi.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => ({
        id: 1,
        title: 'Clean Code',
        author: 'Robert C. Martin',
        genre: 'Non-Fiction',
        publishedYear: 2008,
        description: 'desc',
        isbn: '123',
        pages: 464,
        rating: 4.5
      }),
    }));

    render(<BookDetail />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Clean Code' })).toBeInTheDocument();
    });

    expect(screen.getByText(/by Robert C\. Martin/i)).toBeInTheDocument();
    const links = screen.getAllByRole('link', { name: /Back to Library/i });
    expect(links.length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /Add Another Book/i })).toBeInTheDocument();
  });

  it('[regression] shows "Book not found" for 404', async () => {
    (globalThis.fetch as any) = vi.fn(async () => ({
      ok: false,
      status: 404,
      json: async () => ({ error: 'Book not found' }),
    }));

    render(<BookDetail />);

    await waitFor(() => {
      expect(screen.getByText('Error')).toBeInTheDocument();
    });

    expect(screen.getByText(/Book not found/i)).toBeInTheDocument();
  });
});
