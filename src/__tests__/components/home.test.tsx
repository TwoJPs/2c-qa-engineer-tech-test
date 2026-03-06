import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Home from '../../app/page';

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: any) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe('[sanity] Home component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('[smoke] shows loading state initially', () => {
    (globalThis.fetch as any) = vi.fn(() => new Promise(() => {}));
    render(<Home />);
    expect(screen.getByText('Loading books...')).toBeInTheDocument();
  });

  it('[sanity] renders books after successful fetch', async () => {
    (globalThis.fetch as any) = vi.fn(async () => ({
      ok: true,
      json: async () => ([
        {
          id: 1,
          title: 'Clean Code',
          author: 'Robert C. Martin',
          genre: 'Non-Fiction',
          publishedYear: 2008,
          description: 'desc',
          isbn: '123',
          pages: 464,
          rating: 4.5
        }
      ]),
    }));

    render(<Home />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Book Library' })).toBeInTheDocument();
    });

    expect(screen.getByText('Clean Code')).toBeInTheDocument();
  });

  it('[regression] shows error UI when fetch fails and Try Again retries', async () => {
    let callCount = 0;

    (globalThis.fetch as any) = vi.fn(async () => {
      callCount++;
      if (callCount === 1) {
        return { ok: false };
      }
      return {
        ok: true,
        json: async () => ([])
      };
    });

    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText('Error')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('button', { name: 'Try Again' }));

    // Now second fetch resolves to success
    await waitFor(() =>
      expect(screen.getByRole('heading', { name: 'Book Library' })).toBeInTheDocument()
    );
  });
});