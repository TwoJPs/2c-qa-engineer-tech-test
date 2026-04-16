import { test } from '../fixtures';
import type { NewBookData } from '../pages';
import validationDataJson from '../test-data/add-book-validation.json';
import { VALIDATION_MESSAGES } from '../constants';

const validationData = validationDataJson as Record<string, NewBookData>;

test.describe('Add Book Validation', { tag: '@regression' }, () => {
    test.beforeEach(async ({ pages }) => {
        await test.step('Open the Add Book page', async () => {
            await pages.addBook.goto();
            await pages.addBook.expectPageLoaded();
        });
    });

    test('Shows required validation when title is empty', async ({ pages }) => {
        await test.step('Submit the form with an empty title', async () => {
            await pages.addBook.fillForm(validationData.emptyTitle);
        });

        await test.step('Verify the title required validation message', async () => {
            await pages.addBook.expectTitleValidationMessage(VALIDATION_MESSAGES.requiredField);
        });
    });

    test('Shows required validation when author is empty', async ({ pages }) => {
        await test.step('Submit the form with an empty author', async () => {
            await pages.addBook.fillForm(validationData.emptyAuthor);
        });

        await test.step('Verify the author required validation message', async () => {
            await pages.addBook.expectAuthorValidationMessage(VALIDATION_MESSAGES.requiredField);
        });
    });

    test('Shows minimum value validation when pages is 0', async ({ pages }) => {
        await test.step('Submit the form with pages set to 0', async () => {
            await pages.addBook.fillForm(validationData.zeroPages);
        });

        await test.step('Verify the minimum pages validation message', async () => {
            await pages.addBook.expectPagesValidationMessage(VALIDATION_MESSAGES.pagesMinValue);
        });
    });

    test('Shows validation when published year is in the future', async ({ pages }) => {
        await test.step('Submit the form with a future published year', async () => {
            await pages.addBook.fillForm(validationData.futureYear);
        });

        await test.step('Verify the future year validation message', async () => {
            await pages.addBook.expectPublishedYearValidationMessage(VALIDATION_MESSAGES.futureYear);
        });
    });

    test('Shows validation when ISBN contains alphabets', async ({ pages }) => {
        await test.step('Submit the form with an alphanumeric ISBN', async () => {
            await pages.addBook.fillForm(validationData.isbnWithAlphabets);
        });

        await test.step('Verify the ISBN validation message', async () => {
            await pages.addBook.expectIsbnValidationMessage(VALIDATION_MESSAGES.isbnInvalid);
        });
    });
});
