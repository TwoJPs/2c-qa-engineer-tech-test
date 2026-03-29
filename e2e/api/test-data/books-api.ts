export const validNewBookPayload = {
  title: 'API Testing in Practice',
  author: 'Sam Tester',
  genre: 'Non-Fiction',
  publishedYear: 2024,
  description: 'A request-level regression test for book creation.',
  isbn: '978-0123456789',
  pages: 240,
  rating: 4.6,
};

export const whitespaceOnlyRequiredFieldsPayload = {
  title: '   ',
  author: '   ',
};
