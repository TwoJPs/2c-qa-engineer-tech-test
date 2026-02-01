using TwoCircles.Framework.PlayWright;
using TwoCircles.Framework.PlayWright.API;
using TwoCricles.Framework.Books.API;

namespace TwoCricles.Framework.Books
{
    /// <summary>
    /// Main automation class for Books application - provides access to page objects and API
    /// </summary>
    public class BooksAutomation :WebAutomation
    {
        WebAutomationParameters _parameters;
        private BooksApi _booksApi;

        public BooksAutomation(WebAutomationParameters? parameters) : base(parameters)
        {
            _parameters = parameters;
        }

        public BooksAutomation(WebAutomation page) : base(page) 
        {
            
        }

        /// <summary>
        /// Books Library page accessor
        /// </summary>
        public BooksLibrary Books => new BooksLibrary(this) ;

        /// <summary>
        /// Gets or creates BooksApi instance for API operations
        /// </summary>
        /// <returns>BooksApi instance</returns>
        public async Task<BooksApi> GetBooksApiAsync()
        {
            if (_booksApi == null)
            {
                var request = await new APIRequest().CreateContext(_parameters.URL);
                _booksApi = new BooksApi(request);
            }
            return _booksApi;
        }
    }
}
