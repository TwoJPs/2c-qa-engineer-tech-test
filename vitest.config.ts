/// <reference types="vitest" />
import path from 'node:path'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.{test,spec}.{ts,tsx}', 'tests/**/*.{test,spec}.{ts,tsx}'],
    passWithNoTests: true,
    exclude: [
      '.features-gen/**',
      '.features-gen-api/**',
      'e2e/**',
      'playwright-report/**',
      'test-results/**',
      'allure-report/**',
      'allure-results/**',
      'node_modules/**',
      '.next/**',
    ],
    setupFiles: ['./src/test/setup.ts'],
  },
})
