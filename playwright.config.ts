import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173'

export default defineConfig({
  testDir: './tests',
  use: { baseURL },
  webServer: {
    command: 'npm start -- --host 127.0.0.1',
    env: { HOST: '127.0.0.1', PORT: '4173' },
    url: baseURL,
  },
})
