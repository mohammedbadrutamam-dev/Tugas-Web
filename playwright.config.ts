import { defineConfig } from '@playwright/test'
export default defineConfig({
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 5193 --strictPort --bypass-lock',
    url: 'http://127.0.0.1:5193/'
  }
})
