using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TwoCircles.Framework.PlayWright.API;
using TwoCricles.Framework.Books.API;

namespace TwoCircles.Books.Tests
{
    /// <summary>
    /// Base test class for API-only tests providing BooksApi instance initialization
    /// </summary>
    public class BaseApiTest
    {
        /// <summary>
        /// Instance of BooksApi for API interactions
        /// </summary>
        protected BooksApi Automation { get; set; }

        /// <summary>
        /// Initializes BooksApi instance with API request context
        /// </summary>
        [OneTimeSetUp]
        public async Task GetBooksApiAsync()
        {
            if (Automation == null)
            {
                var request = await new APIRequest().CreateContext(Config.ServerUrl);
                Automation = new BooksApi(request);
            }
        }
    }
}
