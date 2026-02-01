using Microsoft.Playwright;
using Microsoft.Playwright.NUnit;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TwoCircles.Framework.PlayWright.API
{
    /// <summary>
    /// API request handler for Playwright API testing
    /// </summary>
    public class APIRequest : PlaywrightTest, IPlaywrightBase
    {
        public IPlaywright PlayWrightObj { get; set; }

        /// <summary>
        /// Creates API request context with specified base URL
        /// </summary>
        /// <param name="baseUrl">Base URL for API requests</param>
        /// <returns>API request context</returns>
        public async Task<IAPIRequestContext> CreateContext(string baseUrl)
        {
            PlayWrightObj = PlaywrightSingleton.Instance;
            return await this.PlayWrightObj.APIRequest.NewContextAsync(new()
            {
                // All requests we send go to this API endpoint.
                BaseURL = baseUrl
            });
        }
    }
}
