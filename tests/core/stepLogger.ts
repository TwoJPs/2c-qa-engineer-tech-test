import { test } from '@playwright/test';

export class StepLogger {
  static async step<T>(title: string, action: () => Promise<T>): Promise<T> {
    return await test.step(title, action);
  }
}
