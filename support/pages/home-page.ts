import { Locator, Page } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    get bookLibraryHeader(): Locator {
        return this.page.locator('h1', { hasText: 'Book Library' });
    }

    get bookListCards(): Locator {
        return this.page.locator('a[href*="/book/"]');
    }

    get addNewBookBtn(): Locator {
        return this.page.locator('a[href="/add-book"]');
    }

    getBookListCard(title: string): Locator {
        return this.page.getByRole('link', { name: title });
    }

    async navigateToBookListPage() {
        await this.page.goto('/');
    }

}