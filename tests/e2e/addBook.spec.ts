import { test, expect } from '@playwright/test';
import { AddBookPage } from '../pages/AddBookPage';
import { generateBookData } from '@/utils/testData';

test('User can add a book', async ({ page }) => {
  const addBookPage = new AddBookPage(page);

  await page.goto('/');
  await page.getByRole('link', { name: 'Add New Book' }).click();

  const book = generateBookData();

  await addBookPage.addBook(book);
});