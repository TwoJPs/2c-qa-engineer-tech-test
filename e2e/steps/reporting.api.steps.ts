import { createBdd } from 'playwright-bdd';
import * as allure from 'allure-js-commons';

import { testLogger } from '../shared/support/test-logger';
import { test } from '../api/support/test-fixtures';

const { Before, BeforeScenario, BeforeStep, AfterScenario } = createBdd(test);

Before(async () => {
  await allure.parentSuite('QA Engineer Technical Assessment');
  await allure.suite('Book Library Application');
  await allure.label('owner', 'Mukesh');
  await allure.label('framework', 'playwright-bdd');
  await allure.label('layer', 'api');
  await allure.label('application', 'book-library');
});

BeforeScenario(async ({ $bddContext }) => {
  testLogger.scenarioStarted('API', {
    scenarioTitle: $bddContext.testInfo.title,
    tags: $bddContext.tags,
  });
});

BeforeStep(async ({ $bddContext }) => {
  testLogger.stepStarted('API', {
    scenarioTitle: $bddContext.testInfo.title,
    stepTitle: $bddContext.step.title,
  });
});

AfterScenario(async ({ $bddContext }) => {
  testLogger.scenarioFinished('API', {
    durationMs: $bddContext.testInfo.duration,
    errorMessage: $bddContext.testInfo.error?.message,
    scenarioTitle: $bddContext.testInfo.title,
    status: $bddContext.testInfo.status,
  });
});
