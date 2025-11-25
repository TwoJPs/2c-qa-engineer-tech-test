import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AddBook from '../add-book/page';

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

describe('AddBook Component', () => {
  it('should render form with all fields', () => {
    render(<AddBook />);
    
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/author/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/genre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/pages/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/rating/i)).toBeInTheDocument();
  });

  it('should handle rating input - BUG-001', () => {
    render(<AddBook />);
    
    const ratingInput = screen.getByLabelText(/rating/i) as HTMLInputElement;
    fireEvent.change(ratingInput, { target: { value: '4.7' } });
    
    expect(ratingInput.value).toBe('4.7');
  });

  it('should validate required fields', async () => {
    render(<AddBook />);
    
    const submitButton = screen.getByRole('button', { name: /add book/i });
    fireEvent.click(submitButton);
    
    const titleInput = screen.getByLabelText(/title/i) as HTMLInputElement;
    const authorInput = screen.getByLabelText(/author/i) as HTMLInputElement;
    
    expect(titleInput.required).toBe(true);
    expect(authorInput.required).toBe(true);
  });
});
