export class TestConfig {
  static readonly baseURL = process.env.BASE_URL ?? 'http://localhost:3000';
  static readonly isCI = !!process.env.CI;
  static readonly testEnv = process.env.TEST_ENV ?? 'dev';
}
