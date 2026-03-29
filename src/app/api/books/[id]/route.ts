import { NextResponse } from 'next/server';
import { parseBookId } from '@/lib/book-validation';
import { getBookById } from '@/lib/books-data';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const bookId = parseBookId(id);
  
  // Simulate some API delay
  await new Promise(resolve => setTimeout(resolve, 150));
  
  const book = bookId ? getBookById(bookId) : undefined;
  
  if (!book) {
    return NextResponse.json(
      { error: 'Book not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(book);
}
