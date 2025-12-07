# Testing Approach (Simple Explanation)

## Goals

- Make sure users can see the book list, view book details, and add a new book.
- Check error messages and input validation.
- Create fast unit tests for small pieces of the app.
- Create end-to-end Playwright tests to check full user journeys.

# Plan

- Use Playwright E2E tests first to cover the main user journeys and important edge cases.
- Add unit tests to quickly test components and helper functions.
- Add API tests to test GET and POST endpoints for books.
- In CI, run unit + E2E tests. If E2E tests fail, upload Playwright screenshots/logs.

# Important Files

- tests/e2e/* — Full user flow tests
- tests/unit/* — Component and utility tests
- tests/api/* — API tests (GET/POST book)
- playwright.config.ts — E2E configuration
- vitest.config.ts — Unit test configuration
- allure-report/index.html — E2E HTML report
- reports/junit.xml — Unit test report

# How to Run Tests Locally

- npm install
- npm run dev → Starts the app at http://localhost:3000
- npm run test:unit → Run unit tests
- npm run test:e2e → Run e2e tests
- npm run test:api → Run api tests
- npm run test:all -> Run all tests
- npm run report:allure → Open Allure report
- npm run report:unit → Open unit test report