using Allure.Net.Commons;
using Allure.NUnit;
using Allure.NUnit.Attributes;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TwoCricles.Framework.Books.Models;

namespace TwoCircles.Books.Tests.API
{
    /// <summary>
    /// API tests for Books endpoints
    /// </summary>
    [TestFixture]
    [AllureNUnit]
    [AllureSuite("API Tests")]
    [AllureFeature("Books API")]
    [Category("API")]
    [Category("Regression")]
    public class ApiTests : BaseApiTest
    {
        /// <summary>
        /// Creates a book with valid payload and verifies status code, response body, and generated ID
        /// </summary>
        [Test]
        [Category("Smoke")]
        public async Task CreateBookWithValidPayload()
        {
            var newBook = new Book
            {
                Title = $"API Test Book {DateTime.Now.Ticks}",
                Author = "API Test Author",
                Genre = "Fiction",
                PublishedYear = 2024,
                Pages = 150,
                Isbn = "978-1234567890",
                Rating = 4.0,
                Description = "API Test Description"
            };

            var createdBook = await Automation.CreateBookAsync(newBook);

            Assert.IsNotNull(createdBook, "Response body is null");
            Assert.That(createdBook.Id, Is.GreaterThan(0), "Generated ID does not exist");
            Assert.That(createdBook.Title, Is.EqualTo(newBook.Title), "Title mismatch");
            Assert.That(createdBook.Author, Is.EqualTo(newBook.Author), "Author mismatch");
            Assert.That(createdBook.Genre, Is.EqualTo(newBook.Genre), "Genre mismatch");
        }

        /// <summary>
        /// Verifies API returns error when title is missing
        /// </summary>
        [Test]
        public async Task CreateBookWithMissingTitle()
        {
            var book = new Book { Author = "Test Author", Pages = 100 };
            var response = await Automation.CreateBookResponseAsync(book);
            Assert.That(response.Status, Is.EqualTo(400), "Expected 400 Bad Request for missing title");
        }

        /// <summary>
        /// Verifies API returns error when author is missing
        /// </summary>
        [Test]
        public async Task CreateBookWithMissingAuthor()
        {
            var book = new Book { Title = "Test Title", Pages = 100 };
            var response = await Automation.CreateBookResponseAsync(book);
            Assert.That(response.Status, Is.EqualTo(400), "Expected 400 Bad Request for missing author");
        }

        /// <summary>
        /// Verifies API returns error when title is empty
        /// </summary>
        [Test]
        public async Task CreateBookWithEmptyTitle()
        {
            var book = new Book { Title = "", Author = "Test Author", Pages = 100 };
            var response = await Automation.CreateBookResponseAsync(book);
            Assert.That(response.Status, Is.EqualTo(400), "Expected 400 Bad Request for empty title");
        }

        /// <summary>
        /// Verifies API returns error when author is empty
        /// </summary>
        [Test]
        public async Task CreateBookWithEmptyAuthor()
        {
            var book = new Book { Title = "Test Title", Author = "", Pages = 100 };
            var response = await Automation.CreateBookResponseAsync(book);
            Assert.That(response.Status, Is.EqualTo(400), "Expected 400 Bad Request for empty author");
        }

        /// <summary>
        /// Verifies API returns error when publishedYear is invalid (less than 1000)
        /// </summary>
        [Test]
        public async Task CreateBookWithInvalidPublishedYear()
        {
            var book = new Book { Title = "Test Title", Author = "Test Author", PublishedYear = 999, Pages = 100 };
            var response = await Automation.CreateBookResponseAsync(book);
            Assert.That(response.Status, Is.EqualTo(400), "Expected 400 Bad Request for invalid publishedYear");
        }

        /// <summary>
        /// Verifies API returns error when rating is out of valid range (0-5)
        /// </summary>
        [Test]
        public async Task CreateBookWithInvalidRating()
        {
            var book = new Book { Title = "Test Title", Author = "Test Author", Rating = 6, Pages = 100 };
            var response = await Automation.CreateBookResponseAsync(book);
            Assert.That(response.Status, Is.EqualTo(400), "Expected 400 Bad Request for invalid rating");
        }

        /// <summary>
        /// Verifies API returns error when pages is less than 1
        /// </summary>
        [Test]
        public async Task CreateBookWithInvalidPages()
        {
            var book = new Book { Title = "Test Title", Author = "Test Author", Pages = 0 };
            var response = await Automation.CreateBookResponseAsync(book);
            Assert.That(response.Status, Is.EqualTo(400), "Expected 400 Bad Request for invalid pages");
        }


    }
}


/*
 * 
  #region Contract Testing

        /// <summary>
        /// Verifies GET /api/books response schema contains required fields
        /// </summary>
        [Test]
        public async Task VerifyGetBooksResponseSchema()
        {
            var books = await Automation.GetBooksAsync();
            Assert.That(books, Is.Not.Empty, "Books list is empty");

            var book = books[0];
            Assert.That(book.Id, Is.GreaterThan(0), "Id field missing or invalid");
            Assert.That(book.Title, Is.Not.Null.And.Not.Empty, "Title field missing");
            Assert.That(book.Author, Is.Not.Null.And.Not.Empty, "Author field missing");
            Assert.That(book.Genre, Is.Not.Null, "Genre field missing");
            Assert.That(book.PublishedYear, Is.GreaterThanOrEqualTo(1000), "PublishedYear invalid");
            Assert.That(book.Pages, Is.GreaterThanOrEqualTo(1), "Pages invalid");
            Assert.That(book.Rating, Is.InRange(0, 5), "Rating out of range");
        }

        /// <summary>
        /// Verifies GET /api/books/{id} response schema contains required fields
        /// </summary>
        [Test]
        public async Task VerifyGetBookByIdResponseSchema()
        {
            var book = await Automation.GetBookByIdAsync(1);

            Assert.That(book.Id, Is.EqualTo(1), "Id mismatch");
            Assert.That(book.Title, Is.Not.Null.And.Not.Empty, "Title field missing");
            Assert.That(book.Author, Is.Not.Null.And.Not.Empty, "Author field missing");
            Assert.That(book.Genre, Is.Not.Null, "Genre field missing");
            Assert.That(book.PublishedYear, Is.GreaterThanOrEqualTo(1000), "PublishedYear invalid");
            Assert.That(book.Pages, Is.GreaterThanOrEqualTo(1), "Pages invalid");
            Assert.That(book.Isbn, Is.Not.Null, "Isbn field missing");
            Assert.That(book.Rating, Is.InRange(0, 5), "Rating out of range");
            Assert.That(book.Description, Is.Not.Null, "Description field missing");
        }

        /// <summary>
        /// Verifies POST /api/books response schema matches created book
        /// </summary>
        [Test]
        public async Task VerifyCreateBookResponseSchema()
        {
            var newBook = new Book
            {
                Title = $"Contract Test {DateTime.Now.Ticks}",
                Author = "Contract Author",
                Genre = "Fiction",
                PublishedYear = 2024,
                Pages = 100,
                Isbn = "978-1234567890",
                Rating = 4.5,
                Description = "Contract Test"
            };

            var createdBook = await Automation.CreateBookAsync(newBook);

            Assert.That(createdBook.Id, Is.GreaterThan(0), "Id not generated");
            Assert.That(createdBook.Title, Is.EqualTo(newBook.Title), "Title mismatch");
            Assert.That(createdBook.Author, Is.EqualTo(newBook.Author), "Author mismatch");
            Assert.That(createdBook.Genre, Is.EqualTo(newBook.Genre), "Genre mismatch");
            Assert.That(createdBook.PublishedYear, Is.EqualTo(newBook.PublishedYear), "PublishedYear mismatch");
            Assert.That(createdBook.Pages, Is.EqualTo(newBook.Pages), "Pages mismatch");
            Assert.That(createdBook.Isbn, Is.EqualTo(newBook.Isbn), "Isbn mismatch");
            Assert.That(createdBook.Rating, Is.EqualTo(newBook.Rating), "Rating mismatch");
            Assert.That(createdBook.Description, Is.EqualTo(newBook.Description), "Description mismatch");
        }

        #endregion

*/