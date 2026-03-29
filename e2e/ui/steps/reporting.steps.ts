import { createBdd } from 'playwright-bdd';
import * as allure from 'allure-js-commons';

import { testLogger } from '../../shared/support/test-logger';
import { test } from '../support/test-fixtures';

const { Before, BeforeScenario, BeforeStep, AfterScenario } = createBdd(test);

Before(async ({ browserName }) => {
  await allure.parentSuite('QA Engineer Technical Assessment');
  await allure.suite('Book Library Application');
  await allure.label('owner', 'Mukesh');
  await allure.label('framework', 'playwright-bdd');
  await allure.label('layer', 'e2e');
  await allure.label('application', 'book-library');
  await allure.parameter('browser', browserName);
});

BeforeScenario(async ({ $bddContext, browserName }) => {
  testLogger.scenarioStarted('UI', {
    browserName,
    scenarioTitle: $bddContext.testInfo.title,
    tags: $bddContext.tags,
  });
});

BeforeStep(async ({ $bddContext }) => {
  testLogger.stepStarted('UI', {
    scenarioTitle: $bddContext.testInfo.title,
    stepTitle: $bddContext.step.title,
  });
});

AfterScenario(async ({ $bddContext }) => {
  testLogger.scenarioFinished('UI', {
    durationMs: $bddContext.testInfo.duration,
    errorMessage: $bddContext.testInfo.error?.message,
    scenarioTitle: $bddContext.testInfo.title,
    status: $bddContext.testInfo.status,
  });
});
