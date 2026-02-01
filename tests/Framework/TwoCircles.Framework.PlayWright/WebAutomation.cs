using Microsoft.Playwright;
using System.Reflection;
using Task = System.Threading.Tasks.Task;

namespace TwoCircles.Framework.PlayWright
{
    /// <summary>
    /// WebAutomation class
    /// </summary>
    public abstract class WebAutomation : IPlaywrightBase
    {
        public IPlaywright PlayWrightObj { get; set; }

        /// <summary>
        /// Browser type
        /// </summary>
        public Browser Browser = (Browser)Enum.Parse(typeof(Browser), "Chromium");

        /// <summary>
        /// Page container
        /// </summary>
        public IPage Page;

        /// <summary>
        /// Browser context
        /// </summary>
        public IBrowserContext Context { get; set; }

        public IBrowser BrowserObj { get; set; }

        /// <summary>
        /// Default launch options
        /// </summary>
        BrowserTypeLaunchOptions LaunchOptions = new BrowserTypeLaunchOptions
        {
            Args = new[] { "--start-maximized" },
            HandleSIGINT = false,
            Headless = false,
            Timeout = 20000,
            DownloadsPath = Path.Combine(Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location), "BrowserDownloads"),
        };

        /// <summary>
        /// Persistent launch options
        /// </summary>
        BrowserTypeLaunchPersistentContextOptions LaunchOptionsPersistent = new BrowserTypeLaunchPersistentContextOptions
        {
            Args = new[] { "--start-maximized" },
            HandleSIGINT = false,
            Headless = false,
            Timeout = 20000,
            DownloadsPath = Path.Combine(Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location), "BrowserDownloads"),
            ViewportSize = ViewportSize.NoViewport
        };

        /// <summary>
        /// Default context options
        /// </summary>
        BrowserNewContextOptions ContextOptions = new BrowserNewContextOptions
        {
            ViewportSize = ViewportSize.NoViewport,
            AcceptDownloads = true,
            JavaScriptEnabled = true
        };

        /// <summary>
        /// Creates a new instance of the final web automation class
        /// </summary>
        /// <param name="parameters">web automation parameters</param>
        public WebAutomation(WebAutomationParameters? parameters = null)
        {
            this.LaunchOptions = parameters?.LaunchOptions ?? LaunchOptions;
            this.ContextOptions = parameters?.ContextOptions ?? ContextOptions;
            this.LaunchOptionsPersistent = parameters?.LaunchPersistentOptions ?? LaunchOptionsPersistent;
            if (parameters?.Headless == true) { this.LaunchOptions.Headless = true; }
            if (!(parameters?.ExecutablePath == null)) { this.LaunchOptions.ExecutablePath = parameters?.ExecutablePath; }

            var incognito = parameters?.InCognito == false ? false : true;
            if (Page == null) { LaunchBrowserAsync(parameters.URL, true, incognito).Wait(); }
        }

        /// <summary>
        /// Constructor for creating a cross communication with in the different components
        /// </summary>
        /// <param name="automation"></param>
        public WebAutomation(WebAutomation automation)
        {
            this.Page = automation.Page;
        }

        /// <summary>
        /// launch playwright browser
        /// </summary>
        /// <param name="InstallPlayWright">To install latest playwright</param>
        /// <param name="incognito">browser mode</param>
        /// <returns></returns>
        /// <exception cref="NotImplementedException"></exception>
        private async Task LaunchBrowserAsync(string url, bool InstallPlayWright = false, bool incognito = true)
        {
            if (InstallPlayWright)
                this.InstallPlayWright();
            PlayWrightObj = PlaywrightSingleton.Instance;
            IBrowserType browserType = this.Browser switch
            {
                Browser.Chromium => PlayWrightObj.Chromium,
                Browser.Firefox => PlayWrightObj.Firefox,
                _ => throw new NotImplementedException()
            };
            if (incognito)
            {
                BrowserObj = await browserType.LaunchAsync(this.LaunchOptions);
                this.Context = await BrowserObj.NewContextAsync(this.ContextOptions);
                Page = await this.Context.NewPageAsync();
            }
            else
            {
                this.Context = await browserType.LaunchPersistentContextAsync("", LaunchOptionsPersistent);
                Page = this.Context.Pages.First();
            }
            Page.SetDefaultNavigationTimeout(75000);
            await Page.GotoAsync(url);
            //Useful while customizing window size
            int screenWidth = await Page.EvaluateAsync<int>("() => window.screen.width");
            int screenHeight = await Page.EvaluateAsync<int>("() => window.innerHeight");
            await Page.SetViewportSizeAsync(screenWidth, screenHeight);
        }

        private void InstallPlayWright()
        {
            var exitCode = Microsoft.Playwright.Program.Main(new[] { "install" });
            if (exitCode != 0)
            {
                throw new Exception($"Playwright exited with code {exitCode}");
            }
        }
    }
}
