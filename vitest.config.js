import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  test: {
    environment: 'jsdom',

    globals: true,

    setupFiles: ['./src/tests/setup.js'],

    include: [
      'src/**/*.test.{js,jsx}'
    ],

    coverage: {
      provider: 'v8',

      reporter: [
        'text',
        'html',
        'lcov'
      ],

      include: [
        'src/services/threatEngine.js',
        'src/utils/incidentUtils.js',
        'src/components/SeverityBadge.jsx'
      ],

      reportsDirectory: './coverage'
    }
  }
})