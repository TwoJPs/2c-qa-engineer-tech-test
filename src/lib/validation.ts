export function validateBook(input: { title?: string; author?: string }) {
  const errors: string[] = [];
  if (!input.title?.trim()) errors.push('Title is required');
  if (!input.author?.trim()) errors.push('Author is required');
  return errors;
}
