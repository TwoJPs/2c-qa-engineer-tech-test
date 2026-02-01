using Microsoft.Playwright;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TwoCircles.Framework.PlayWright;
using TwoCricles.Framework.Books.Models;

namespace TwoCricles.Framework.Books
{
    /// <summary>
    /// Page Object class for Book Form page - handles add/edit book operations and book details display
    /// </summary>
    public class BookForm : BooksAutomationBase
    {

        public BookForm(WebAutomation container) : base(container)
        {

        }

        #region PageObjects

        public ILocator TitleInput => Page.Locator("input#title");

        public ILocator AuthorInput => Page.Locator("input#author");

        public ILocator GenreInput => Page.Locator("select#genre");

        public ILocator PublishedYearInput => Page.Locator("input#publishedYear");

        public ILocator PagesInput => Page.Locator("input#pages");

        public ILocator IsbnInput => Page.Locator("input#isbn");

        public ILocator RatingInput => Page.Locator("input#rating");

        public ILocator DescriptionInput => Page.Locator("textarea#description");

        public ILocator AddBookButton => Page.Locator("button[type='submit']");

        public ILocator CancelButton => Page.Locator("//button[@type='submit']/following::*");

        public ILocator BackToLibraryButton => Page.Locator("//*[text()='Back to Library']");
        public ILocator AddAnotherBookButton => Page.Locator("//*[text()='Add Another Book']");
        public ILocator BackToLibraryLink => Page.GetByRole(AriaRole.Link, new() { Name = "← Back to Library" });

        public ILocator BookAddedconfirmation => Page.GetByRole(AriaRole.Heading, new() { Name = "Book Added Successfully!" });
        public ILocator BookDetail(string detail) => Page.Locator($"//*[text()='{detail}']").First;
        public ILocator Rating => Page.Locator("//*[text()='Rating']/../div/span").First;



        #endregion

        #region PageMethods

        /// <summary>
        /// Creates a new book with validation and navigates back to library
        /// </summary>
        /// <param name="book">Book object with required fields (Title, Author) and optional fields</param>
        public async Task CreateBookAsync(Book book)
        {
            if (string.IsNullOrEmpty(book.Title) || string.IsNullOrEmpty(book.Author))
                throw new ArgumentException("Title and Author are required");

            await TitleInput.FillAsync(book.Title);
            await AuthorInput.FillAsync(book.Author);

            if (!string.IsNullOrEmpty(book.Genre))
                await GenreInput.SelectOptionAsync(book.Genre);

            if (book.PublishedYear >= 1000)
                await PublishedYearInput.FillAsync(book.PublishedYear.ToString());

            if (book.Pages >= 1)
                await PagesInput.FillAsync(book.Pages.ToString());
            else if (book.Pages <= 0)
                throw new ArgumentException("Pages must be >= 1");

            if (!string.IsNullOrEmpty(book.Isbn))
                await IsbnInput.FillAsync(book.Isbn);

            if (book.Rating >= 0 && book.Rating <= 5)
                await RatingInput.FillAsync(book.Rating.ToString());
            else if (book.Rating != 0)
                throw new ArgumentException("Rating must be between 0 and 5");

            if (!string.IsNullOrEmpty(book.Description))
                await DescriptionInput.FillAsync(book.Description);

            await AddBookButton.ClickAsync();
            await BookAddedconfirmation.WaitForAsync(new() { Timeout = 3000 });
            await BackToLibraryButton.ClickAsync();
        }

        /// <summary>
        /// Verifies if a book was successfully created by checking visibility
        /// </summary>
        /// <param name="title">Book title</param>
        /// <param name="author">Book author</param>
        /// <returns>True if book is visible, false otherwise</returns>
        public async Task<bool> VerifyBookCreated(string title, string author)
        {
            var bookLocator = Page.Locator($"//h2[text()='{title}']/../../p[1][text()[2]='{author}']");
            return await bookLocator.IsVisibleAsync();
        }

        #endregion
    }
}
