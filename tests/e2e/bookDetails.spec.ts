import { HomePage } from '../pages/HomePage';
import { test, expect } from '@playwright/test';

test('Verify user can navigate to book details', async ({ page }) => {
  const home = new HomePage(page);

  await home.navigate();

  await home.clickBook('The Great Gatsby');

  await expect(page.locator('text=F. Scott Fitzgerald')).toBeVisible();
});