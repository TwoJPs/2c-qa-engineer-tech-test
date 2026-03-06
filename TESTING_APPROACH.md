
# Testing Approach – QA Engineer Tech Test (Book Library App)

## 1) E2E Testing with Playwright (Primary Focus)
- Complete journey: Home → Add Book → Success → Redirect → Details.
- Main functionality: list, details, add book.
- Error & edge cases: API failures, 404, empty list, loading states.
- Responsive: mobile viewport tests for Home & Add Book.
- Form validation & submission: required fields + pages min constraint, success redirect.

## 2) Unit Testing with Vitest
- Components: Home, AddBook, BookDetail tested with React Testing Library.
- Utility: validateBook tested for missing/valid fields.
- Mocked APIs: global.fetch, Next router/link mocked.
- Error handling: UI and API handlers tested for error states and codes.

## 4) Test Quality & Organization
- OOP framework: BasePage, POMs, PageFactory, Builder, Strategy.
- Tags: @smoke @sanity @regression for Playwright; [smoke]/[sanity]/[regression] in Vitest.
- Hooks: beforeEach/afterEach in unit tests; serial mode for mutating E2E suite.
- Meaningful assertions: visible text, navigation, response shapes.

## Reporting & Logs
- Playwright HTML + JUnit + Allure (always enabled).
- Steps via test.step() visible in reports.
- Failures attach console errors, request failures, HTTP errors.
