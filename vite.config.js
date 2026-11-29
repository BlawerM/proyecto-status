import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import process from 'node:process'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiUrl = (env.VITE_API_URL || 'http://localhost:3000')
    .trim()
    .replace(/\/tasks\/?$/, '')
    .replace(/\/+$/, '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/tasks': {
          target: apiUrl,
          changeOrigin: true,
        }
      }
    }
  }
})
