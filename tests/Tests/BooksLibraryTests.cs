using Allure.NUnit;
using Allure.NUnit.Attributes;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using TwoCricles.Framework.Books.API;

namespace TwoCircles.Books.Tests
{
    /// <summary>
    /// Tests for Books Library home page functionality including page load and book display
    /// </summary>
    [TestFixture]
    [AllureNUnit]
    [AllureFeature("Books Library")]
    [Category("Regression")]
    public class BooksLibraryTests : BaseTest
    {

        [OneTimeSetUp]
        public async Task BooksSetup()
        {
            base.LoadTestData();
            await Automation.Books.WaitForLoadingToDisappearAsync();
        }

        /// <summary>
        /// Verifies home page loads successfully with Add New Book button and book tiles
        /// </summary>
        [Test]
        [Order(1)]
        public async Task VerifyHomePageLoadedAsync()
        {
            var isAddNewButtonVisible = await Automation.Books.AddNewButton.IsVisibleAsync();
            Assert.IsTrue(isAddNewButtonVisible, "Add New Book button is not visible");

            var tilesCount = await Automation.Books.BookTile.CountAsync();
            Assert.That(tilesCount, Is.GreaterThan(0), "No book tiles loaded on home page");
        }

        /// <summary>
        /// Verifies book details from test data are displayed on home page
        /// </summary>
        [Test]
        [Order(1)]
        public async Task VerifyBookDetailsPresentAsync()
        {
            var book = TestData[0];
            var details = new[] { book.Author, book.Genre, book.PublishedYear.ToString(), book.Pages.ToString(), book.Rating.ToString(), "View details →" };

            Assert.IsTrue(await Automation.Books.BookTileByName(book.Title).IsVisibleAsync(), $"Detail '{book.Title}' not visible");
            foreach (var detail in details)
            {
                Assert.IsTrue(await Automation.Books.BookDetail(book.Title, detail).IsVisibleAsync(), $"Detail '{detail}' not visible");
            }
        }

        /// <summary>
        /// Verifies UI book count matches API response count
        /// </summary>
        [Test]
        [Order(1)]
        public async Task VerifyBookCountMatchesAPIResponse()
        {
            var apiBooks=await (await Automation.GetBooksApiAsync()).GetBooksAsync();
            var uiBookCount = await Automation.Books.BookTile.CountAsync();            
            Assert.That(uiBookCount, Is.EqualTo(apiBooks.Count), $"UI book count ({uiBookCount}) does not match API count ({apiBooks.Count})");
        }

        /// <summary>
        /// Verifies UI for invalid book
        /// </summary>
        [Test]
        [Order(1000)]
        public async Task ValidateInvalidBookId()
        {
            await Automation.Page.GotoAsync(Config.ServerUrl + "/book/Invalid");
            await Automation.Page.GetByText("Book not found").WaitForAsync(new() { Timeout = 5000 });
            Assert.That(await Automation.Page.GetByText("Error").IsVisibleAsync());
        }
    }
}
