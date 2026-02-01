using Microsoft.Playwright;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TwoCircles.Framework.PlayWright
{
    /// <summary>
    /// Iplaywright interface to hold the playwright instance
    /// </summary>
    public interface IPlaywrightBase
    {
        IPlaywright PlayWrightObj { get; set; }
    }

    /// <summary>
    /// Plawright singleton class to instantiate the playwright browser instance
    /// </summary>
    public static class PlaywrightSingleton
    {
        private static IPlaywright _instance;
        private static readonly object _lock = new object();
        public static IPlaywright Instance
        {
            get
            {
                if (_instance == null)
                {
                    lock (_lock)
                    {
                        if (_instance == null)
                        {
                            _instance = Playwright.CreateAsync().Result;
                        }
                    }
                }
                return _instance;
            }
        }
    }
}
