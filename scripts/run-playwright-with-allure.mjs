import { spawn, spawnSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';

const mode = process.argv[2];

const uiProjectArgs = ['--project', 'ui-chromium', '--project', 'ui-firefox', '--project', 'ui-webkit'];

const commandsByMode = {
  all: [
    ['npx', ['bddgen', 'test', '-c', 'playwright.config.ts']],
    ['npx', ['playwright', 'test', '-c', 'playwright.config.ts']],
  ],
  ui: [
    ['npx', ['bddgen', 'test', '-c', 'playwright.config.ts']],
    ['npx', ['playwright', 'test', '-c', 'playwright.config.ts', ...uiProjectArgs]],
  ],
  api: [
    ['npx', ['bddgen', 'test', '-c', 'playwright.config.ts']],
    ['npx', ['playwright', 'test', '-c', 'playwright.config.ts', '--project', 'api']],
  ],
};

if (!commandsByMode[mode]) {
  console.error('Usage: node scripts/run-playwright-with-allure.mjs <all|ui|api>');
  process.exit(1);
}

function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  return typeof result.status === 'number' ? result.status : 1;
}

function openAllureReport() {
  const child = spawn('npx', ['allure', 'open', 'allure-report'], {
    detached: true,
    shell: process.platform === 'win32',
    stdio: 'ignore',
  });

  child.unref();
}

rmSync('allure-results', { recursive: true, force: true });
rmSync('allure-report', { recursive: true, force: true });

let exitCode = 0;

for (const [command, args] of commandsByMode[mode]) {
  exitCode = run(command, args);
  if (exitCode !== 0) {
    break;
  }
}

if (existsSync('allure-results')) {
  const reportExitCode = run('npx', ['allure', 'generate', 'allure-results', '--clean', '-o', 'allure-report']);

  if (reportExitCode === 0) {
    openAllureReport();
  }
}

process.exit(exitCode);
