import { test } from '../fixtures';
test.describe('Numeric Input Spinners', { tag: '@regression' }, () => {
    test.beforeEach(async ({ pages }) => {
        await test.step('Open the Add Book page', async () => {
            await pages.home.goto();
            await pages.home.clickAddBook();
            await pages.addBook.expectPageLoaded();
        });
    });

    test('Numeric fields increment and decrement with keyboard arrows', async ({ pages }) => {
        await test.step('Verify the pages field keyboard stepper', async () => {
            await pages.addBook.expectPagesStepperKeyboardWorks();
        });

        await test.step('Verify the published year field keyboard stepper', async () => {
            await pages.addBook.expectPublishedYearStepperKeyboardWorks();
        });

        await test.step('Verify the rating field keyboard stepper', async () => {
            await pages.addBook.expectRatingStepperKeyboardWorks();
        });
    });

    test('Numeric fields increment and decrement with mouse clicks', async ({ pages }) => {
        await test.step('Verify the pages field mouse stepper', async () => {
            await pages.addBook.expectPagesStepperMouseWorks();
        });

        await test.step('Verify the published year field mouse stepper', async () => {
            await pages.addBook.expectPublishedYearStepperMouseWorks();
        });

        await test.step('Verify the rating field mouse stepper', async () => {
            await pages.addBook.expectRatingStepperMouseWorks();
        });
    });
});
