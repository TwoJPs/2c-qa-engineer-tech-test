import { NextRequest, NextResponse } from 'next/server';
import { getBooks, addBook } from '@/lib/books-data';
import { validateCreateBookRequest } from '@/lib/book-validation';

export async function GET() {
  // Simulate some API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return NextResponse.json(getBooks());
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validationResult = validateCreateBookRequest(body);

    if (!validationResult.ok) {
      return NextResponse.json(
        { error: validationResult.error },
        { status: 400 }
      );
    }

    const newBook = addBook(validationResult.data);

    // Simulate some API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    return NextResponse.json(newBook, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON' },
      { status: 400 }
    );
  }
}
