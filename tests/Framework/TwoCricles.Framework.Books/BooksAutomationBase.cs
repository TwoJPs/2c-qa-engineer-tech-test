using Microsoft.Playwright;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TwoCircles.Framework.PlayWright;

namespace TwoCricles.Framework.Books
{
    /// <summary>
    /// Base class for Books page objects - provides common loading state handling
    /// </summary>
    public class BooksAutomationBase : PageBase
    {

        public BooksAutomationBase(WebAutomation automation) : base(automation)
        {
            
        }

        #region PageObjects

        ILocator Loadingbooks => Page.GetByText("Loading books...");
        ILocator LoadingbookDetails => Page.GetByText("Loading book details...");

        #endregion

        #region PageMethods

        /// <summary>
        /// Waits for books loading indicator to disappear
        /// </summary>
        public async Task WaitForLoadingToDisappearAsync()
        {
            await Loadingbooks.WaitForAsync(new() { State = WaitForSelectorState.Hidden, Timeout = 10000 });
        }
        /// <summary>
        /// Waits for book details loading indicator to disappear
        /// </summary>
        public async Task WaitForLoadingDetailsToDisappearAsync()
        {
            await LoadingbookDetails.WaitForAsync(new() { State = WaitForSelectorState.Hidden, Timeout = 10000 });
        }

        #endregion
    }
}
