import { Locator, Page } from '@playwright/test';

export class AddBookFormPage {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    get title(): Locator {
        return this.page.locator('#title');
    }

    get authorName(): Locator {
        return this.page.locator('#author');
    }

    get genre(): Locator {
        return this.page.locator('#genre');
    }

    get genreOptions(): Locator {
        return this.page.locator('#genre option');
    }

    get publishedYear(): Locator {
        return this.page.locator('#publishedYear');
    }

    get pages(): Locator {
        return this.page.locator('#pages');
    }

    get isbn(): Locator {
        return this.page.locator('#isbn');
    }

    get rating(): Locator {
        return this.page.locator('#rating');
    }

    get description(): Locator {
        return this.page.locator('#description');
    }

    get addBook(): Locator {
        return this.page.getByRole('button', { name: 'Add Book' });
    }

    get successMessage(): Locator {
        return this.page.getByText('Book Added Successfully!');
    }
}