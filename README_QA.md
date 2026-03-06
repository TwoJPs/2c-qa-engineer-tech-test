
# QA Automation Add-on – Book Library App

This folder contains the Playwright + Vitest automation setup for the Book Library tech test.

## Key commands


## Run unit tests
- Unit tests: "npm run test" 

##set environment where you want to run
- set ENV: $env:TEST_ENV = "dev"

- E2E tests: `npm run test:e2e`
- Smoke: `npm run test:e2e:smoke`
- Sanity: `npm run test:e2e:sanity'
- Regression: 'npm run test:e2e:regression'
- Allure report: 'npm run report:allure' & allure open allure-report
