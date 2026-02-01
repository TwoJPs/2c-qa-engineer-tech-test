using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TwoCircles.Books.Tests
{
    /// <summary>
    /// Configuration class for reading application settings from config file
    /// </summary>
    public class Config
    {
        private static readonly string AppConfigFilePath = Path.Combine(Directory.GetCurrentDirectory(), "TwoCircles.Books.Tests.dll.config");

        private static readonly ExeConfigurationFileMap FileMap = new()
        {
            ExeConfigFilename = AppConfigFilePath
        };

        private static readonly System.Configuration.Configuration Conf = ConfigurationManager.OpenMappedExeConfiguration(FileMap, ConfigurationUserLevel.None);

        /// <summary>
        /// Gets the server URL from application configuration
        /// </summary>
        public static string ServerUrl => Conf.AppSettings.Settings["ServerURL"].Value;
    }
}
