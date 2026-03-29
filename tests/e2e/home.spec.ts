import { HomePage } from '../pages/HomePage';
import { test, expect } from '@playwright/test';


test('Verify books are displayed on home page', async ({ page }) => {
  const home = new HomePage(page);

  await home.navigate();

  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('text=Books')).toBeVisible();
});