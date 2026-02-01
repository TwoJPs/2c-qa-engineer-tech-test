using Microsoft.Playwright;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TwoCircles.Framework.PlayWright
{
    /// <summary>
    /// Base class for all page objects - provides access to Page and WebAutomation instances
    /// </summary>
    public class PageBase
    {
        /// <summary>
        /// Playwright Page instance
        /// </summary>
        public IPage Page { get; set; }

        /// <summary>
        /// WebAutomation instance for cross-page navigation
        /// </summary>
        public WebAutomation WebAutomationInstance;

        /// <summary>
        /// Initializes page base with WebAutomation instance
        /// </summary>
        /// <param name="automation">WebAutomation instance</param>
        public PageBase(WebAutomation automation)
        {
            this.WebAutomationInstance = automation;
            this.Page = automation.Page ?? throw new Exception("Page object is null");
        }
    }
}
