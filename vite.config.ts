// vite.config.ts
import { defineConfig } from 'vitest/config'   // если используешь vitest
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        environment: 'jsdom',                       // фронтовые тесты
        setupFiles: './src/test/setup.ts',
        css: true,
        environmentMatchGlobs: [['**/api/**/*.test.ts', 'node']], // api-тесты
    },
})
