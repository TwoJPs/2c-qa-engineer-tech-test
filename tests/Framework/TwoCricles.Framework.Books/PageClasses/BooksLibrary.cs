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
    /// Page Object class for Books Library home page - handles book listing and navigation
    /// </summary>
    public class BooksLibrary :BooksAutomationBase
    {

        public BooksLibrary(WebAutomation container) : base(container)
        {

        }

        #region PageObjects

        public ILocator AddNewButton => Page.Locator("//*[text()='Add New Book']");

        public ILocator BookTile => Page.Locator("//div[@class='p-6']");

        public ILocator BookTileByName(string name) => Page.Locator($"//h2[text()='{name}']");

        public ILocator BookTileByNameAndAuthor(string name, string author) => Page.Locator($"//h2[text()='{name}']/../../p[1][text()[2]='{author}']");

        public ILocator BookDetail(string title,string detail) => Page.Locator($"//h2[text()='{title}']/../..//*[text()='{detail}']"); 

        #endregion


        #region PageMethods

        /// <summary>
        /// Navigates to Add New Book page
        /// </summary>
        /// <returns>BookForm page object</returns>
        public async Task<BookForm> MoveToAddNewAsync()
        {
            await this.WaitForLoadingToDisappearAsync();
            await this.AddNewButton.ClickAsync();
            var addNewBookPage = new BookForm(WebAutomationInstance);
            await addNewBookPage.AddBookButton.WaitForAsync(new() { Timeout = 3000 });
            return addNewBookPage;
        }

        /// <summary>
        /// Creates a new book and returns to library
        /// </summary>
        /// <param name="book">Book to create</param>
        /// <returns>BookForm page object</returns>
        public async Task<BookForm> AddNewBookAsync(Book book)
        {
            await this.WaitForLoadingToDisappearAsync();
            await this.AddNewButton.ClickAsync();
            var addNewBookPage = new BookForm(WebAutomationInstance);
            await addNewBookPage.CreateBookAsync(book);
            return addNewBookPage;
        }

        /// <summary>
        /// Selects a book by name and navigates to details page
        /// </summary>
        /// <param name="name">Book title</param>
        /// <returns>BookForm page object with book details</returns>
        public async Task<BookForm> SelectABookByNameAsync(string name)
        {
            await this.WaitForLoadingToDisappearAsync();
            await this.BookTileByName(name).ClickAsync();
            await this.WaitForLoadingDetailsToDisappearAsync();
            var details =  new BookForm(WebAutomationInstance);
            await details.BackToLibraryButton.WaitForAsync(new() { Timeout = 5000 });
            return details;
        }

        #endregion
    }
}
