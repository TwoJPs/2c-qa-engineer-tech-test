using Allure.NUnit;
using Newtonsoft.Json.Schema;
using NJsonSchema;
using System.IO;
using TwoCricles.Framework.Books.Models;
using JsonSchema = NJsonSchema.JsonSchema;

namespace TwoCircles.Books.Tests.API
{
    /// <summary>
    /// Contract testing to validate API responses match defined JSON schemas
    /// </summary>
    [TestFixture]
    [AllureNUnit]
    [Category("API"), Category("Contract"), Category("smoke")]
    public class ContractTests : BaseApiTest
    {
        /// <summary>
        /// Validates GET /api/books response matches BooksSchema (array of books)
        /// </summary>
        [Test]
        public async Task ValidateGetBooksContractAsync()
        {
            var response = await Automation.GetBooksResponseAsync("/api/books");
            Assert.That(response.Status, Is.EqualTo(200));

            var json = await response.TextAsync();

            var schema = await JsonSchema.FromFileAsync("TestData/BooksSchema.json");
            var errors = schema.Validate(json);

            Assert.That(errors, Is.Empty, "Response does not match Books contract");
        }

        /// <summary>
        /// Validates GET /api/books/{id} response matches BookSchema (single book object)
        /// </summary>
        [Test]
        public async Task ValidateGetBookByIdContractAsync()
        {
            var response = await Automation.GetBooksResponseAsync("/api/books/1");
            Assert.That(response.Status, Is.EqualTo(200));

            var json = await response.TextAsync();

            var schema = await JsonSchema.FromFileAsync("TestData/BookSchema.json");
            var errors = schema.Validate(json);

            Assert.That(errors, Is.Empty, "Response does not match Book contract");
        }

        /// <summary>
        /// Validates POST /api/books response matches BookSchema after creating a new book
        /// </summary>
        [Test]
        public async Task ValidatePostResponseContractAsync()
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
            var response = await Automation.CreateBookResponseAsync(newBook);
            Assert.That(response.Status, Is.EqualTo(201).Or.EqualTo(200));

            var json = await response.TextAsync();

            var schema = await JsonSchema.FromFileAsync("TestData/BookSchema.json");
            var errors = schema.Validate(json);

            Assert.That(errors, Is.Empty, "POST response does not match Book contract");
        }
    }
}
