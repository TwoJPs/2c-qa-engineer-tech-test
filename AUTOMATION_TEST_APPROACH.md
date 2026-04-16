# Playwright Automation Test Approach

## Overview

This project uses Playwright as an end-to-end automation layer around the Book Library application. The approach was designed to keep the tests readable, reusable, and easy to split by execution purpose:

- `smoke` for core user journeys
- `regression` for deeper functional coverage
- `intercept` for controlled API and error-path scenarios

The suite combines page objects, shared fixtures, test data files, API capture helpers, and API interception helpers so we can test both user behavior and frontend/backend contract alignment.

## Architecture

### 1. Playwright configuration

The main setup lives in [playwright.config.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/playwright.config.ts).

Key decisions:

- Test root is `./tests`
- Tests run in parallel locally with `fullyParallel: true`
- CI uses retries and a single worker for stability
- `baseURL` is `http://localhost:3000`
- The app server is started automatically with `npm run dev`
- Tests run across `chromium`, `firefox`, and `webkit`
- Trace collection is enabled on first retry

This gives us browser coverage while still keeping the local authoring experience simple.

### 2. Fixture layer

Shared fixtures are defined in [tests/fixtures.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/fixtures.ts).

We extend the base Playwright `test` object with a `pages` fixture that returns a `PageFactory`. That keeps specs cleaner because tests can call:

- `pages.home`
- `pages.addBook`
- `pages.bookDetail`

instead of repeatedly constructing page objects in each test.

### 3. Page object model

Page object creation is centralized in [tests/page-factory.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/page-factory.ts), with page classes in:

- [tests/pages/home/home.page.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/pages/home/home.page.ts)
- [tests/pages/add-book/add-book.page.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/pages/add-book/add-book.page.ts)
- [tests/pages/book-details/book-detail.page.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/pages/book-details/book-detail.page.ts)

Why this structure was used:

- locators are stored once and reused
- page actions are abstracted into business-level methods like `openBook()`, `fillForm()`, and `submit()`
- assertions stay close to the UI they belong to
- tests remain focused on behavior, not selector plumbing

### 4. Shared data and constants

To avoid hardcoding values across specs, common values live in:

- [tests/constants.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/constants.ts)
- [tests/test-data/new-book.json](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/test-data/new-book.json)
- [tests/test-data/add-book-validation.json](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/test-data/add-book-validation.json)

This makes the suite easier to maintain and keeps test intent clear.

## Test Suite Division

### Smoke tests

Smoke coverage lives in [tests/smoke/smoke.spec.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/smoke/smoke.spec.ts).

Purpose:

- verify the app loads
- verify the library list is visible
- verify navigation to book details works
- verify a user can add a new book successfully

These are the highest-value flows and are intended to give a fast confidence check after a deployment or major change.

Run with:

```bash
npm run test:smoke
```

### Regression tests

Regression coverage lives in:

- [tests/regression/add-book-validation.spec.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/regression/add-book-validation.spec.ts)
- [tests/regression/numeric-spinners.spec.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/regression/numeric-spinners.spec.ts)
- [tests/regression/ui-api-mapping.spec.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/regression/ui-api-mapping.spec.ts)
- [tests/regression/ui-mapping-Book-Details.spec.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/regression/ui-mapping-Book-Details.spec.ts)

Purpose:

- form validation coverage
- numeric input behavior coverage
- UI and API response consistency checks
- detail page content verification
- navigation coverage beyond the basic smoke path


Run with:

```bash
npm run test:regression
```

### Intercept tests

Intercept coverage lives in [tests/intercept/api-error-scenarios.spec.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/intercept/api-error-scenarios.spec.ts).

Purpose:

- simulate API failures without depending on backend changes
- validate frontend behavior for 404, 500, and network failure cases
- verify empty-state rendering
- verify duplicate-ISBN rejection logic

These tests are especially useful for negative scenarios that are hard to create reliably through the real application state alone.

Run with:

```bash
npm run test:intercept
```

## API Intercept Strategy

The intercept helpers live in [tests/api-intercepts.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/api-intercepts.ts).

This helper layer was added so we can mock backend responses in a reusable way instead of rewriting `page.route()` logic in every test.

Examples:

- `interceptGetBooks()` returns a custom book list
- `interceptGetBookById()` returns a book by id or a mocked `404`
- `interceptPostBook()` simulates successful creation
- `interceptPostBookThenRejectDuplicate()` simulates a success on the first POST and a `409 Duplicate ISBN` on the second

This approach gives us deterministic tests for edge cases while still keeping the test code readable.

## UI/API Mapping Strategy

Two helper files support contract-style checks between the rendered UI and API responses:

- [tests/api-capture.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/api-capture.ts)
- [tests/ui-api-mapping.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/ui-api-mapping.ts)

Approach:

- wait for the real API response during the user action
- capture the JSON payload from `/api/books` or `/api/books/[id]`
- assert that the UI renders the same values returned by the API

Why this matters:

- it reduces the risk of validating against stale hardcoded expectations
- it checks the contract between backend payload and frontend rendering
- it helps catch mapping or formatting issues that pure happy-path tests might miss

## Special Cases Used in Specific Tests

### 1. Browser-native validation messages

In the add-book validation tests we read the browser validation message directly from the input element using `element.validationMessage`.

This was important because HTML5 form validation messages can vary by browser. To keep the tests stable across `chromium`, `firefox`, and `webkit`, the assertions use regex-based patterns from [tests/constants.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/constants.ts) instead of expecting one exact text string.

### 2. Numeric spinner controls

The numeric spinner tests use a dedicated helper in [tests/pages/add-book/bounding-box-helper.ts](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/tests/pages/add-book/bounding-box-helper.ts).

This helper:

- reads the input bounding box
- clicks multiple possible coordinates near the spinner arrows
- accounts for browser differences in spinner positioning

This was a special-case solution because native number input spinners do not behave consistently across browsers, and simple locator-based clicking is not always enough.

### 3. Duplicate ISBN scenario

The duplicate ISBN case is handled as a two-step mocked flow:

1. first POST returns `201 Created`
2. second POST returns `409 Duplicate ISBN`

This was used because a duplicate-data scenario is difficult to guarantee with the in-memory app state unless we control the backend behavior during the test.

### 4. Empty state and backend failure states

For home page error testing, the suite intercepts `GET /api/books` and forces:

- empty list responses
- `404` responses
- `500` responses

This allows us to validate that the frontend shows the correct empty-state and error-state messaging instead of only testing successful data loads.

### 5. Network failure on create

For one add-book negative path, the POST request is aborted entirely with `route.abort()`.

This covers a real failure mode that is different from a normal server error response and confirms the UI handles connection issues gracefully.

## Tagging and Execution

The project exposes the following scripts in [package.json](/c:/AutomationTest-2C/2c-qa-engineer-tech-test/package.json):

- `npm run test:e2e`
- `npm run test:smoke`
- `npm run test:regression`
- `npm run test:intercept`

Current tagging approach:

- regression and intercept suites use Playwright tags
- smoke is currently matched through `@smoke` in test titles and describe text

## Why This Approach Works

This automation approach balances coverage and maintainability:

- smoke tests protect the core business flow
- regression tests protect detailed user behavior and data rendering
- intercept tests protect resilience and error handling
- page objects keep the suite maintainable
- data files and constants reduce duplication
- API capture checks improve confidence that UI and backend stay aligned


