using Allure.Net.Commons;
using Allure.NUnit;
using Microsoft.Playwright;
using NUnit.Framework.Interfaces;
using System.Reflection;
using System.Text.Json;
using System.Threading.Tasks;
using TwoCircles.Framework.PlayWright;
using TwoCircles.Framework.PlayWright.API;
using TwoCricles.Framework.Books;
using TwoCricles.Framework.Books.API;
using TwoCricles.Framework.Books.Models;

namespace TwoCircles.Books.Tests
{
    /// <summary>
    /// Base test class providing common setup, browser configuration, and test data management for all test classes
    /// </summary>
    [TestFixture]
    public class BaseTest : BooksAutomation
    {
        #region variables
        /// <summary>
        /// Instance of BooksAutomation for UI interactions
        /// </summary>
        public BooksAutomation Automation { get; set; }

        /// <summary>
        /// Instance of BooksApi for API interactions
        /// </summary>
        public BooksApi BooksApi { get; set; }

        static BrowserTypeLaunchOptions LaunchOptions = new BrowserTypeLaunchOptions
        {
            Args = new[] { "--start-maximized" },
            HandleSIGINT = false,
            Headless = false,
            Timeout = 20000,
            DownloadsPath = Path.Combine(Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location), "BrowserDownloads"),
        };

        static BrowserNewContextOptions ContextOptions = new BrowserNewContextOptions
        {
            ViewportSize = ViewportSize.NoViewport,
            AcceptDownloads = true,
            JavaScriptEnabled = true
        };
        static WebAutomationParameters parameters => new WebAutomationParameters() { ContextOptions = ContextOptions, LaunchOptions = LaunchOptions, URL = Config.ServerUrl };


        protected List<Book> TestData;
        #endregion

        /// <summary>
        /// ctor
        /// </summary>
        public BaseTest() : base(parameters)
        {
            Automation = this;
        }


        /// <summary>
        /// Loads test data from test-data.json file in TestData directory
        /// </summary>
        public void LoadTestData()
        {
            var jsonPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "TestData", "test-data.json");
            var jsonContent = File.ReadAllText(jsonPath);
            var data = JsonSerializer.Deserialize<BooksList>(jsonContent);
            TestData = data.books;
        }
        [SetUp]
        public virtual async Task BeforeTest()
        {
            InitializeTracing();
        }

        private async Task InitializeTracing()
        {
            await Automation.Page.Context.Tracing.StartAsync(new()
            {
                Screenshots = true,
                Snapshots = true,
                Sources = true
            });
        }
        /// <summary>
        /// Captures and attaches screenshot on test failure
        /// </summary>
        [TearDown]
        public async Task TearDownAttachScreenshotOnFailure()
        {
            if (TestContext.CurrentContext.Result.Outcome.Status == TestStatus.Failed)
            {
                var screenshotPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "Screenshots", $"{TestContext.CurrentContext.Test.MethodName}_{DateTime.Now:yyyyMMdd_HHmmss}.png");
                Directory.CreateDirectory(Path.GetDirectoryName(screenshotPath));
                
                try
                {
                    var screenshot = await Page.ScreenshotAsync(new() { FullPage = true });
                    AllureApi.AddAttachment(TestContext.CurrentContext.Test.MethodName, "image/png", screenshot);
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Failed to capture screenshot: {ex.Message}");
                }
            }
        }

    }
}