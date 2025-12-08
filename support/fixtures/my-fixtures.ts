/* eslint-disable react-hooks/rules-of-hooks */
import { test as base } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { BookDetailsPage } from '../pages/book-details-page';
import { AddBookFormPage } from '../pages/add-book-form-page';

type MyFixtures = {
    homePage: HomePage;
    bookDetailsPage: BookDetailsPage;
    addBookFormPage: AddBookFormPage;
}

export const test = base.extend<MyFixtures>({

    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    bookDetailsPage: async ({ page }, use) => {
        await use(new BookDetailsPage(page));
    },

    addBookFormPage: async ({ page }, use) => {
        await use(new AddBookFormPage(page));
    },
});