# QA Engineer Tech Test Guide

## Welcome

Congratulations on being invited to complete our QA Engineer technical test. This guide explains what the application does and what a strong submission should cover.

## What You're Building

You will be working with a Book Library Application built with Next.js. The application allows users to:

1. View a list of books on the home page.
2. Open individual books to see full details.
3. Add new books through a form.

## Your Mission

Create a thoughtful automated test suite for the application. We want to understand how you approach quality, coverage, readability, and maintainability.

## What We're Looking For

### 1. E2E testing with Playwright

- Test the main user journeys.
- Cover edge cases and error handling.
- Consider responsive behavior.
- Validate navigation and form submission flows.

### 2. Unit testing with Vitest

- Test utility functions and isolated logic.
- Mock API calls appropriately where needed.
- Validate error handling and boundary conditions.

### 3. Test quality and organization

- Use clear naming and structure.
- Keep assertions meaningful and specific.
- Apply hooks and fixtures thoughtfully.
- Prefer maintainable abstractions over duplication.

## Getting Started

### Prerequisites

- Node.js 18+
- Git
- A code editor such as VS Code

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Verify the application manually at [http://localhost:3000](http://localhost:3000).

4. Run the test suites:

   ```bash
   npm run test
   npm run test:e2e
   npm run test:e2e:ui
   npm run test:e2e:api
   ```

## Application Structure

```text
src/
|-- app/
|   |-- api/books/          # API endpoints
|   |-- book/[id]/          # Book detail page
|   |-- add-book/           # Add book form
|   `-- page.tsx            # Home page
|-- lib/
|   `-- books-data.ts       # Shared data store
`-- types/
    `-- book.ts             # TypeScript types
```

## API Endpoints

### GET /api/books

- Returns all books.

### GET /api/books/[id]

- Returns a specific book by identifier.
- Returns `404` when the book does not exist.

### POST /api/books

- Creates a new book.
- Required fields: `title`, `author`
- Returns validation errors for invalid payloads.

## Tips for Success

- Start with the highest-value user journeys.
- Make failures easy to diagnose.
- Test the application from the user's perspective.
- Keep the suite deterministic and avoid flaky timing assumptions.

## Submission Notes

- Work in your own private fork if required by the hiring process.
- Document your approach in a markdown file.
- Include test reports when useful.
- Submit your pull request when ready.

## Good Luck

We are excited to see how you think about software quality and test strategy.
