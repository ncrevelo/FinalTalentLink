import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: ['./vitest.setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      include: [
        'src/components/ui/**/*.{ts,tsx}',
        'src/shared/hooks/**/*.{ts,tsx}',
        'src/shared/utils/**/*.{ts,tsx}',
        'src/shared/constants/index.ts',
        'src/modules/onboarding/components/**/*.{ts,tsx}',
        'src/modules/chatbot/components/**/*.{ts,tsx}',
        'src/modules/chatbot/hooks/**/*.{ts,tsx}',
        'src/modules/onboarding/types/index.ts',
        'src/modules/jobs/components/**/*.{ts,tsx}',
        'src/modules/actor/components/ActorDashboardHeader.tsx'
      ],
      exclude: [
        'src/app/**',
        'src/documentacion/**',
        'src/**/__tests__/**',
        'src/components/ui/index.ts',
        'src/shared/hooks/index.ts',
        'src/shared/components/**',
        'src/shared/config/**',
        'src/shared/types/**',
        'src/shared/index.ts',
        'src/modules/onboarding/index.ts',
        'src/modules/onboarding/hooks/**',
        'src/modules/onboarding/services/**',
        'src/modules/jobs/components/index.ts',
        'src/modules/jobs/components/JobApplicationsManager.tsx',
        'src/modules/jobs/components/JobCreateForm.tsx',
        'src/modules/jobs/components/JobEditForm.tsx',
        'src/modules/jobs/components/JobList.tsx'
      ],
      thresholds: {
        lines: 0.9,
        statements: 0.9,
        branches: 0.9,
        functions: 0.9
      }
    }
  }
});
