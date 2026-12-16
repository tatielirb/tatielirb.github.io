import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const path = (dir: string) => fileURLToPath(new URL(dir, import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@messages': path('./messages'), '@': path('./src') } },
  test: { environment: 'jsdom', include: ['src/**/*.test.{ts,tsx}'] },
})
