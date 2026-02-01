using Allure.NUnit;
using Allure.NUnit.Attributes;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TwoCricles.Framework.Books;
using TwoCricles.Framework.Books.Models;

namespace TwoCircles.Books.Tests
{
    /// <summary>
    /// Tests for Add New Book functionality including form validation and book creation
    /// </summary>
    [TestFixture]
    [AllureNUnit]
    [AllureFeature("New Book")]
    [Category("Regression")]
    public class AddNewBookTests :BaseTest
    {
        BookForm detailsPage;
        [SetUp]
        public async Task BooksSetup()
        {
            detailsPage = await Automation.Books.MoveToAddNewAsync();

        }

        [TearDown]
        public async Task Teardown()
        {
            await Automation.Page.GotoAsync(Config.ServerUrl);
        }

        /// <summary>
        /// Validates required field error messages for Title, Author, Pages, PublishedYear, and Rating
        /// </summary>
        [Test]
        public async Task ValidateFieldRequiredMessageAsync()
        {
           await detailsPage.AddBookButton.ClickAsync();

            var validationMessage = await detailsPage.TitleInput.EvaluateAsync<string>(
            "el => el.validationMessage");
            Assert.That(validationMessage, Is.EqualTo("Please fill out this field."));
            await detailsPage.TitleInput.FillAsync("demo");
            await detailsPage.AddBookButton.ClickAsync();

            validationMessage = await detailsPage.AuthorInput.EvaluateAsync<string>(
            "el => el.validationMessage");
            Assert.That(validationMessage, Is.EqualTo("Please fill out this field."));
            await detailsPage.AuthorInput.FillAsync("demo");
            await detailsPage.AddBookButton.ClickAsync();

            validationMessage = await detailsPage.PagesInput.EvaluateAsync<string>(
            "el => el.validationMessage");
            Assert.That(validationMessage, Is.EqualTo("Value must be greater than or equal to 1."));
            await detailsPage.PagesInput.FillAsync("1");

            await detailsPage.PublishedYearInput.FillAsync("1");
            await detailsPage.AddBookButton.ClickAsync();
            validationMessage = await detailsPage.PublishedYearInput.EvaluateAsync<string>(
            "el => el.validationMessage");
            Assert.That(validationMessage, Is.EqualTo("Value must be greater than or equal to 1000."));
            await detailsPage.PublishedYearInput.FillAsync("1000");

            await detailsPage.RatingInput.FillAsync("9");
            await detailsPage.AddBookButton.ClickAsync();
            validationMessage = await detailsPage.RatingInput.EvaluateAsync<string>(
            "el => el.validationMessage");
            Assert.That(validationMessage, Is.EqualTo("Value must be less than or equal to 5."));
            await detailsPage.RatingInput.FillAsync("2");

        }

        /// <summary>
        /// Verifies that clicking Cancel button does not create a book in the system
        /// </summary>
        [Test]
        public async Task ValidateCancelButtonAsync()
        {
            var booksCount = (await (await Automation.GetBooksApiAsync()).GetBooksAsync()).Count;
            await detailsPage.TitleInput.FillAsync("demo");
            await detailsPage.AuthorInput.FillAsync("demo");
            await detailsPage.PagesInput.FillAsync("1");
            await detailsPage.CancelButton.ClickAsync();
            var latestCount = (await (await Automation.GetBooksApiAsync()).GetBooksAsync()).Count;
            Assert.That(booksCount.Equals(latestCount));
        }

        /// <summary>
        /// Creates a new book and verifies it appears in both UI and API response
        /// </summary>
        [Test]
        [Category("Smoke")]
        public async Task AddNewBookAndVerifyInUIAndAPIAsync()
        {
            var newBook = new Book
            {
                Title = $"Test Book {DateTime.Now.Ticks}",
                Author = "Test Author",
                Genre = "Fiction",
                PublishedYear = 2024,
                Pages = 200,
                Isbn = "978-1234567890",
                Rating = 4.5,
                Description = "Test Description"
            };

            await detailsPage.CreateBookAsync(newBook);
            await Automation.Books.WaitForLoadingToDisappearAsync();            
            var isVisibleInUI = await detailsPage.BookDetail(newBook.Title).IsVisibleAsync(new() { Timeout = 5000});
            Assert.IsTrue(isVisibleInUI, $"Book '{newBook.Title}' not visible in UI");
            var apiBooks = await (await Automation.GetBooksApiAsync()).GetBooksAsync();
            var bookInAPI = apiBooks.FirstOrDefault(b => b.Title == newBook.Title && b.Author == newBook.Author);
            Assert.IsNotNull(bookInAPI, $"Book '{newBook.Title}' not found in API response");
        }



    }
}
