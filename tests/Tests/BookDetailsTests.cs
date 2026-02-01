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
    /// Tests for Book Details page functionality including URL validation and data verification
    /// </summary>
    [TestFixture]
    [AllureNUnit]
    [AllureFeature("Book Details")]
    [Category("Regression")]
    public class BookDetailsTests : BaseTest
    {
        Book book;
        BookForm detailsPage;
        [OneTimeSetUp]
        public async Task BooksSetup()
        {
            base.LoadTestData();
            await Automation.Books.WaitForLoadingToDisappearAsync();
            book = TestData[0];
            detailsPage = await Automation.Books.SelectABookByNameAsync(book.Title);

        }

        /// <summary>
        /// Validates that URL contains the correct book ID after navigation
        /// </summary>
        [Test]
        public async Task UrlValidationAsync()
        {

            var currentUrl = Page.Url;
            Assert.That(currentUrl, Does.Contain($"/book/{book.Id}"), $"URL does not contain book ID {book.Id}. Current URL: {currentUrl}");
        }

        /// <summary>
        /// Verifies all book details are displayed correctly on the details page
        /// </summary>
        [Test]
        public async Task BookDetails()
        {
            var details = new[] { book.Title, book.Author, book.Genre, book.PublishedYear.ToString(), book.Pages.ToString(), book.Isbn, book.Rating.ToString() };
            foreach (var detail in details)
            {
                Assert.IsTrue(await detailsPage.BookDetail(detail).IsVisibleAsync(), $"Detail '{detail}' not visible");
            }
            var ratingText = await detailsPage.Rating.TextContentAsync();
            Assert.That(ratingText, Does.Contain($"({book.Rating}/5)"), $"Rating text does not match. Expected: ({book.Rating}/5), Actual: {ratingText}");

            var buttons = new[] { detailsPage.BackToLibraryButton, detailsPage.AddAnotherBookButton };
            foreach (var button in buttons)
            {
                Assert.IsTrue(await button.IsVisibleAsync());
            }
        }

        /// <summary>
        /// Verifies book details on UI match data from API response
        /// </summary>
        [Test]
        public async Task VerifyDetailsMatchAPIData()
        {
            var apiBook = await (await Automation.GetBooksApiAsync()).GetBookByIdAsync(TestData[0].Id);
            Assert.IsNotNull(apiBook, "Book not found in API response");

            var details = new[] { apiBook.Title, apiBook.Author, apiBook.Genre, apiBook.PublishedYear.ToString(), apiBook.Pages.ToString(), apiBook.Isbn, apiBook.Rating.ToString() };
            foreach (var detail in details)
            {
                Assert.IsTrue(await detailsPage.BookDetail(detail).IsVisibleAsync(), $"Detail '{detail}' not visible");
            }
        }


    }
}
