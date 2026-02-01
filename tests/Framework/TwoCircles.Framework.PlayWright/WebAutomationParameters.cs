using Microsoft.Playwright;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TwoCircles.Framework.PlayWright
{
    /// <summary>
    /// Class for webautomation parameters
    /// </summary>
    public class WebAutomationParameters
    {
        /// <summary>
        /// Browser Type launch options
        /// </summary>
        public BrowserTypeLaunchOptions? LaunchOptions { get; set; }

        /// <summary>
        /// Browser Type launch persistent options
        /// </summary>
        public BrowserTypeLaunchPersistentContextOptions? LaunchPersistentOptions { get; set; }

        /// <summary>
        /// BrowserNewContextOptions
        /// </summary>
        public BrowserNewContextOptions? ContextOptions { get; set; }

        /// <summary>
        /// Headless
        /// </summary>
        public bool Headless { get; set; } = false;

        /// <summary>
        /// Executable path
        /// </summary>
        public string? ExecutablePath { get; set; } = null;

        /// <summary>
        /// InCognito
        /// </summary>
        public bool InCognito { get; set; } = true;

        /// <summary>
        /// Url
        /// </summary>
        public string? URL { get; set; }
    }
}
