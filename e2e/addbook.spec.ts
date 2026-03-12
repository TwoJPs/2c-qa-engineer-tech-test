import { test, expect } from '@playwright/test';

test.describe('Book Library Application', () => {
  const baseURL = 'http://localhost:3000';

test('should load the book list page and display books', async ({ page }) => {
  await page.goto(`${baseURL}/`);
  await page.waitForLoadState('networkidle');    
  await expect(page.locator('text=The Great Gatsby')).toBeVisible();
  await expect(page.locator('h2:text("To Kill a Mockingbird")')).toBeVisible();
});

test('should add a new book', async ({ page }) => {
   await page.goto(`${baseURL}/`);
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('text=Add New Book', { state: 'visible' }); 
 await page.click('text=Add New Book'); 
  await page.waitForSelector('input[id="title"]', { state: 'visible' });  
  await page.fill('input#title', 'New Book Title');
  await page.fill('input#author', 'Author Name');
  await page.fill('input#pages', '100'); 
  await page.click('button[type="submit"]');  
  await expect(page.locator('h1:text("New Book Title")')).toBeVisible();
});

test('should show validation error when pages field is missing', async ({ page }) => {
    await page.goto(`${baseURL}/add-book`);
    await page.waitForLoadState('networkidle');
    await page.click('button[type="submit"]');
    // Use JavaScript to check if the input is invalid
    const isValid = await page.$eval(
      'input[name="pages"]',
      el => (el as HTMLInputElement).checkValidity()
    ); // Cast el to HTMLInputElement and check validity
    expect(isValid).toBe(false); // Assert that the input is invalid
});
test('should show validation errors for mandatory Title and Author fields', async ({ page }) => {  
  await page.goto(`${baseURL}/add-book`); 
  await page.waitForLoadState('networkidle'); 
  await page.click('button[type="submit"]'); 
  const titleValid = await page.$eval(
    'input#title',
    (el: HTMLInputElement) => el.checkValidity()
  );
  expect(titleValid).toBe(false); 
  const authorValid = await page.$eval(
    'input#author',
    (el: HTMLInputElement) => el.checkValidity()
  );
  expect(authorValid).toBe(false); 
  await page.fill('input#title', 'Sample Book Title');
  await page.fill('input#author', 'Sample Author');
  const titleValidAfter = await page.$eval(
    'input#title',
    (el: HTMLInputElement) => el.checkValidity()
  );
  expect(titleValidAfter).toBe(true);
  const authorValidAfter = await page.$eval(
    'input#author',
    (el: HTMLInputElement) => el.checkValidity()
  );
  expect(authorValidAfter).toBe(true);
});



});