import { Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AddBookPage extends BasePage {
    constructor(page: Page) { super(page); }

    titleInput = this.page.getByRole('textbox', { name: 'Title *' });
    authorInput = this.page.getByRole('textbox', { name: 'Author *' });
    pagesInput = this.page.getByRole('spinbutton', { name: 'Pages' });
    ISBNInput = this.page.getByRole('textbox', { name: 'ISBN' });
    ratingInput = this.page.getByRole('spinbutton', { name: 'Rating' });
    descriptionInput = this.page.getByRole('textbox', { name: 'Description' });
    addBtn = this.page.getByRole("button", { name: "Add Book" });
    cancelBtn = this.page.getByRole("button", { name: "Cancel" });

    async enterTitle(title: string) {
        await this.titleInput.fill(title);
    }

    async enterAuthor(author: string) {
        await this.authorInput.fill(author);
    }

    async enterPages(pages: string) {
        await this.pagesInput.fill(pages);
    }
    async enterISBN(ISBN: string) {
        await this.ISBNInput.fill(ISBN);
    }
    async enterRating(rating: string) {
        await this.ratingInput.fill(rating);
    }
    async enterDescription(description: string) {
        await this.descriptionInput.fill(description);
    }

    async fillForm(title: string, author: string, pages: string, ISBN: string, rating: string, description: string) {
        await this.enterTitle(title);
        await this.enterAuthor(author);
        await this.enterPages(pages);
        await this.enterISBN(ISBN);
        await this.enterRating(rating);
        await this.enterDescription(description);
    }

    async addBook() {
        await this.addBtn.click();
    }

    async expectSuccessMessage(msg: string) {
        await expect(this.page.getByText(msg)).toBeVisible();
    }

}