import * as React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import AddBook from '../app/add-book/page';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(), 
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}));
const mockSubmit = jest.fn();
describe('AddBookPage Component', () => {
 beforeEach(()=>{
  jest.resetAllMocks();
 });  
  test('renders AddBookPage component', () => {
    render(<AddBook onSubmit={mockSubmit} />);
    const heading = screen.getByText(/Add Book/i);
    expect(heading).toBeInTheDocument();
  });  

});