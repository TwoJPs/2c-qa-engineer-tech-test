import { Locator, Page } from '@playwright/test';

export class BookDetailsPage {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    get errorMessage(): Locator {
        return this.page.getByText('Book not found');
    }

    get backToLibraryButton(): Locator {
        return this.page.getByRole('link', { name: 'Back to Library', exact: true });
    }

    async bookName(name: string): Promise<Locator> {
        return this.page.getByText(name);
    }

    async bookGenre(genre: string): Promise<Locator> {
        return this.page.getByText(genre).first();
    }

    async bookPublishedYear(publishedYear: string): Promise<Locator> {
        return this.page.getByText(publishedYear).first();
    }

    async bookPages(pages: string): Promise<Locator> {
        return this.page.getByText(pages).first();
    }

    async bookISBN(isbn: string): Promise<Locator> {
        return this.page.getByText(isbn);
    }

    async bookDescription(description: string): Promise<Locator> {
        return this.page.getByText(description).first();
    }

}