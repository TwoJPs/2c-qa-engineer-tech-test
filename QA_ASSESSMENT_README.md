# 📘 Lead Quiality Engineer – Assessment Read Me

This Framework contain the automated api test and ui tests scripted using playwright and typescript and also contains the Test Plan, Test Cases, Execution results and bug report.

---

## 📑 Table of Contents

1. Overview  
2. Prerequisites  
3. Installation  
4. Testing Types  
  a. API Tests  
  b. UI Tests  
5. Running Tests  
6. Framework Structure
7. Test Documents

---

## Overview

This project uses the following tool stack:

- **Playwright** – End-to-end (E2E) UI and API testing  
- **Vitest** – Unit testing

Tests are categorized using tags such as:

`@api`, `@ui`, `@smoke`, `@regression`, `@fail`


## Prerequisites

Make sure the following are installed on your system:

- **Node.js** (Version 18 or higher)  
- **npm** (Comes with Node.js)  
- **Git** (For cloning the repository)

Verify installations:

```bash
node -v
npm -v
git --version
```

---

## 📦 Installation

fork the respository

Clone the repository:

```bash
git clone <repository-url> 
```
Install dependencies:
```bash
npm install
```
---
## Testing Types

### 1. API Tests
- Validating the backend api endpoints (`GET /api/books`,  `GET /api/books/{id}`, `POST /api/books/`)
- Autoamted api test are located under `tests/api` directory
- api tests are seggregated based on the tags `@api`, `@smoke`, `@regression`

### 2. UI Tests
- Validate the Book Library functional flows that invloces book list verification, book details and add a new book validations.
- Automated UI test are located under the `tests/ui` directory
- ui tests are seggregated based on the tags `@ui`, `@smoke`, `@regression`


##  Running Tests
###  Run All Tests (Unit + API + UI)
```bash
npm run test
```
---
### Run API Tests Only
```bash
npm run test:api
```
---
### Run UI Tests Only
```bash
npm run test:ui
```
---
### Run Smoke Tests Only
```bash
npm run test:smoke
```
---
### Run Regression Tests Only
```bash
npm run test:regression
```
---
## 📁 Folder Structure
```
.
├── tests/
│   ├── api/                 # api specs - api tests
│   └── ui/                  # ui specs - ui test 
├── tests-artifacts/         # test cases, screenshots, videos, test-plan, bugs
├── support/
│   ├── fixtures/            # playwright fixtures to maintain through context
│   └── pages/               # contians page objects of different pages
│   └── utils/               # different utils
├── package.json             # executing scripts and maintaing libraries
└── QA_ASSESSMENT_README.md
```
----
## Test Documents

- tests-artifacts/test-plan.md - This file contains the test plan that descirbed the approach taken to test.
- tests-artifacts/attachments - This folder contains the screenshots and videos of test evidence related to bug and functional testing.
- tests-artifacts/Bugs.md - This file contains the bugs that has been identified as part of testing.
- tests-artifacts/Test_Cases_Book_Library.xlsx - This file contains the test cases that has been identified as part of testing both function ui and api.

## Author
Charan Teja

## Upodated On
December 8th 2025