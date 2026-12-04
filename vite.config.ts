import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function withTrailingSlash(value: string) {
  return value.endsWith('/') ? value : `${value}/`
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = withTrailingSlash(env.VITE_BASE_PATH || '/')
  const siteUrl = (env.VITE_SITE_URL || 'https://your-domain.example').replace(/\/$/, '')

  return {
    base,
    plugins: [react()],
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
    },
    build: {
      target: 'es2022',
      cssCodeSplit: true,
      sourcemap: false,
    },
    preview: {
      port: 4173,
      strictPort: true,
    },
  }
})
