import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddBook from '../../app/add-book/page';

const pushMock = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
}));

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: any) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe('[sanity] AddBook component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    pushMock.mockClear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it('[smoke] renders the form', () => {
    render(<AddBook />);
    expect(screen.getByRole('heading', { name: 'Add New Book' })).toBeInTheDocument();
  });

  it('[sanity] submits valid data → shows success → redirects', async () => {
    (globalThis.fetch as any) = vi.fn(async () => ({
      ok: true,
      json: async () => ({ id: 123 }),
    }));

    render(<AddBook />);

    await userEvent.type(screen.getByLabelText(/title/i), 'Test Title');
    await userEvent.type(screen.getByLabelText(/author/i), 'Test Author');

    await userEvent.clear(screen.getByLabelText(/pages/i));
    await userEvent.type(screen.getByLabelText(/pages/i), '10');

    await userEvent.click(screen.getByRole('button', { name: /add book/i }));

    await waitFor(() =>
      expect(screen.getByText(/Book Added Successfully!/i)).toBeInTheDocument()
    );

    // Redirect happens after 1500ms - we need to advance timers
    vi.advanceTimersByTime(1500);

    expect(pushMock).toHaveBeenCalledWith('/book/123');
  });

  it('[regression] shows error banner when API returns error', async () => {
    (globalThis.fetch as any) = vi.fn(async () => ({
      ok: false,
      json: async () => ({ error: 'Failed to add book' }),
    }));

    render(<AddBook />);

    await userEvent.click(screen.getByRole('button', { name: /add book/i }));

    await waitFor(() =>
      expect(screen.getByText(/Failed to add book/i)).toBeInTheDocument()
    );
  });
});