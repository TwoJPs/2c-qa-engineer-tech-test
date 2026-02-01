# Books Application - Test Automation Framework

## 📖 Overview

Comprehensive test automation framework for the Books Management System, built with **Playwright**, **C#**, and **NUnit**. Supports UI, API, and Contract testing with Allure reporting.

---

## 🛠️ Technology Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Language** | C# | .NET 8.0 |
| **UI Automation** | Playwright | Latest |
| **Test Framework** | NUnit | 3.x |
| **Reporting** | Allure | Latest |
| **API Testing** | Playwright API | Latest |
| **Schema Validation** | NJsonSchema | Latest |

---

## 📁 Project Structure

```
tests/
├── Framework/
│   ├── TwoCircles.Framework.PlayWright/          # Core Playwright wrapper
│   │   ├── WebAutomation.cs                      # Browser management
│   │   ├── PageBase.cs                           # Base page class
│   │   ├── PlaywrightBase.cs                     # Playwright singleton
│   │   └── API/
│   │       └── APIRequest.cs                     # API request handler
│   │
│   └── TwoCricles.Framework.Books/               # Books-specific framework
│       ├── BooksAutomation.cs                    # Main automation class
│       ├── BooksAutomationBase.cs                # Base with common methods
│       ├── PageClasses/
│       │   ├── BooksLibrary.cs                   # Home page POM
│       │   └── BookForm.cs                       # Add/Edit/Details POM
│       ├── API/
│       │   └── BooksApi.cs                       # Books API wrapper
│       └── Models/
│           └── Models.cs                         # Book data models
│
└── Tests/
    ├── BooksLibraryTests.cs                      # Home page tests
    ├── BookDetailsTests.cs                       # Details page tests
    ├── AddNewBookTests.cs                        # Book creation tests
    ├── ApiTests.cs                               # API tests
    ├── ContractTests.cs                          # Contract tests
    ├── BaseTest.cs                               # Base test class
    ├── BaseApiTest.cs                            # Base API test class
    ├── Configurations/
    │   └── Config.cs                             # Configuration reader
    └── TestData/
        ├── test-data.json                        # Test data
        ├── BookSchema.json                       # Single book schema
        └── BooksSchema.json                      # Books array schema
```

---

## 🚀 Getting Started

### Prerequisites

1. **.NET 8.0 SDK**
   ```bash
   # Download from: https://dotnet.microsoft.com/download/dotnet/8.0
   dotnet --version
   ```

2. **Allure CLI** (Optional - for reporting)
   ```bash
   # Windows (using Scoop)
   scoop install allure
   
   # macOS (using Homebrew)
   brew install allure
   
   # Verify installation
   allure --version
   ```

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tests
   ```

2. **Restore dependencies**
   ```bash
   dotnet restore
   ```

3. **Build the solution**
   ```bash
   dotnet build
   ```

4. **Install Playwright browsers**
   ```bash
   # IMPORTANT: Build first, then install browsers
   pwsh bin/Debug/net8.0/playwright.ps1 install
   
   # Or for specific browser
   pwsh bin/Debug/net8.0/playwright.ps1 install chromium
   ```

5. **Configure application URL**
   
   Edit `Tests/TwoCircles.Books.Tests.dll.config`:
   ```xml
   <appSettings>
     <add key="ServerURL" value="http://localhost:3000" />
   </appSettings>
   ```

---

## ▶️ Running Tests

### Run All Tests
```bash
dotnet test
```

### Run Specific Test Class
```bash
# Run API tests only
dotnet test --filter "ClassName=ApiTests"

# Run UI tests only
dotnet test --filter "ClassName=BooksLibraryTests"

# Run Contract tests only
dotnet test --filter "ClassName=ContractTests"
```

### Run Tests by Category
```bash
# Run all API tests
dotnet test --filter "TestCategory=API"

# Run all UI tests
dotnet test --filter "TestCategory=UI"
```

### Run with Allure
```bash
dotnet test --logger:"allure;LogDirectory=allure-results"
allure serve allure-results
```

---

## 🧪 Test Suites

### 1. UI Tests (9 tests)

**BooksLibraryTests** - Home Page
- ✅ Verify home page loads
- ✅ Verify book details present
- ✅ Verify book count matches API

**BookDetailsTests** - Details Page
- ✅ URL validation
- ✅ Book details display
- ✅ Details match API data

**AddNewBookTests** - Book Creation
- ✅ Field validation messages
- ✅ Cancel button functionality
- ✅ End-to-end book creation

### 2. API Tests (8 tests)

**Positive Scenarios**
- ✅ Create book with valid payload

**Negative Scenarios**
- ❌ Missing title
- ❌ Missing author
- ❌ Empty title
- ❌ Empty author
- ❌ Invalid published year
- ❌ Invalid rating
- ❌ Invalid pages

### 3. Contract Tests (3 tests)

- ✅ GET /api/books schema validation
- ✅ GET /api/books/{id} schema validation
- ✅ POST /api/books response schema validation

**Total: 20 automated tests**

---

## 📊 Allure Reporting

```bash
# Generate and serve report
allure serve allure-results
```

**Features**: Test summary, Screenshots on failure, Test history, Execution timeline

**Sample Reports**: The `TestReports/` directory contains sample test execution reports for reference

---

## 🎨 Key Features

- **Page Object Model**: Separation of elements and test logic
- **Singleton Pattern**: Shared Playwright instance
- **Data-Driven**: JSON-based test data with timestamps
- **Auto Screenshots**: Captured on failure, attached to Allure
- **Explicit Waits**: Loading indicator handling

---

## ⚙️ Configuration

**Application URL**: Edit `Tests/TwoCircles.Books.Tests.dll.config`
```xml
<appSettings>
  <add key="ServerURL" value="http://localhost:3000" />
</appSettings>
```

**Headless Mode**: Set `Headless = true` in `BaseTest.cs`

**Test Data**: Located in `Tests/TestData/test-data.json`

---

## 🔍 Debugging

**IDE**: Set breakpoints → Right-click test → Debug  
**Console**: `Console.WriteLine($"Current URL: {Page.Url}");`

---

## 📝 Extending Tests

See code examples in [Test Design & Coverage Summary](TEST_DESIGN_AND_COVERAGE_SUMMARY.md)

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Playwright browsers not installed | `dotnet build` → `pwsh bin/Debug/net8.0/playwright.ps1 install` |
| Tests fail with "Page is null" | Check application URL in config file |
| Allure report not generating | Install Allure CLI: `scoop install allure` (Windows) or `brew install allure` (macOS) |
| Test data not loading | Verify `test-data.json` exists in `TestData/` directory |

---

## 📚 Best Practices

✅ Use Page Object Model  
✅ Wait for loading indicators  
✅ Use unique test data (timestamps)  
✅ One test = one behavior  
✅ Add XML documentation

---

## 📄 Additional Documentation

- [Test Plan](TEST_PLAN.md)
- [Test Design & Coverage Summary](TEST_DESIGN_AND_COVERAGE_SUMMARY.md)
- [Playwright Documentation](https://playwright.dev/dotnet/)
- [NUnit Documentation](https://docs.nunit.org/)
- [Allure Documentation](https://docs.qameta.io/allure/)

---

**Framework Version**: 1.0  
**Last Updated**: 2024  
**Maintained By**: QA Team
