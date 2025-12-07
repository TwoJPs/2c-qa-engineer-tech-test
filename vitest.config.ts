/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ["tests/unit/**/*.test.ts"],
    exclude: ['tests/e2e/**', 'tests/api/**', 'node_modules', '.git'],
    reporters: ['default',
      ['junit', { outputFile: './reports/junit.xml', suiteName: 'Vitest Suite' }],
    ],
    coverage: {
      reporter: ['text', 'html'],
      reportsDirectory: './coverage', // folder to output coverage reports
    },
  },
})
