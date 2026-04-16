export const APP_TEXT = {
  homePageHeading: 'Book Library',
  addBookPageHeading: 'Add New Book',
  addBookButtonLabel: 'Add New Book',
  addBookSubmitButton: 'Add Book',
  addBookSuccessMessage: 'Book Added Successfully!',
  backToLibraryLink: 'Back to Library',
  addAnotherBookButton: 'Add Another Book',
};

export const BOOK_TITLES = {
  greatGatsby: 'The Great Gatsby',
  nineteenEightyFour: '1984',
};

export const BOOK_AUTHORS = {
  nineteenEightyFour: 'George Orwell',
};

export const BOOK_GENRES = {
  classic: 'Classic',
  fiction: 'Fiction',
};

export const EMPTY_STATE_TEXT = {
  title: 'No books found',
  description: 'Start by adding your first book!',
};

export const API_ERROR_MESSAGES = {
  invalidJson: 'Invalid JSON',
  titleAndAuthorRequired: 'Title and author are required',
  duplicateIsbn: 'Duplicate ISBN',
  booksNotFound: 'Books not found',
  internalServerError: 'Internal server error',
  failedToFetchBooks: 'Failed to fetch books',
};

export const ERROR_MESSAGE_PATTERNS = {
  booksLoadFailure: /books not found|Failed to fetch books|error loading books/i,
  serverFailure: /internal server error|Failed to fetch books|something went wrong/i,
  createBookFailure: /internal server error|failed to add book/i,
  networkFailure: /network error|failed to fetch|Load failed|NetworkError when attempting to fetch resource./i,
};

export const MOCK_LIBRARY = {
  largeBookCount: 100,
};

export const VALIDATION_MESSAGES = {
  requiredField: /fill out this field/i,
  pagesMinValue: /greater than|no less than|range underflow/i,
  futureYear: /year cannot be in the future|invalid year/i,
  isbnInvalid: /invalid isbn|isbn must be numeric/i,
  duplicateIsbn: /isbn already exists|duplicate isbn/i,
};

export const INPUT_LABELS = {
  title: 'Title *',
  author: 'Author *',
  genre: 'Genre',
  publishedYear: 'Published Year',
  pages: 'Pages',
  isbn: 'ISBN',
  rating: 'Rating (1-5)',
  description: 'Description',
};
