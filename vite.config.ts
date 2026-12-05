import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function withTrailingSlash(value: string) {
  return value.endsWith('/') ? value : `${value}/`
}

function realSiteUrl(value: string | undefined) {
  const candidate = (value || '').trim().replace(/\/+$/, '')

  if (!/^https?:\/\//i.test(candidate) || /your-domain\.example/i.test(candidate)) {
    return ''
  }

  return candidate
}

function siteHtmlPlugin(siteUrl: string): Plugin {
  return {
    name: 'site-url-html',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        if (siteUrl) {
          return html.replaceAll('%VITE_SITE_URL%', siteUrl)
        }

        // No real domain is configured. Drop URL-dependent tags instead of
        // publishing a placeholder canonical or social image URL.
        return html
          .replace(/[ \t]*<link\s+rel="canonical"[^>]*>\r?\n?/g, '')
          .replace(/[ \t]*<meta\s+property="og:url"[^>]*>\r?\n?/g, '')
          .replace(/[ \t]*<meta\s+property="og:image(?::[^"]*)?"[^>]*>\r?\n?/g, '')
          .replace(/[ \t]*<meta\s+name="twitter:image(?::alt)?"[^>]*>\r?\n?/g, '')
          .replace(/[ \t]*"url":\s*"[^"]*",\r?\n?/g, '')
          .replace(/[ \t]*"image":\s*"[^"]*",\r?\n?/g, '')
      },
    },
  }
}

function stripCspInDev(): Plugin {
  return {
    name: 'strip-csp-in-dev',
    apply: 'serve',
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        html.replace(
          /[ \t]*<meta\s+http-equiv="Content-Security-Policy"[\s\S]*?\/>\r?\n?/g,
          '',
        ),
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = withTrailingSlash(env.VITE_BASE_PATH || '/')
  const siteUrl = realSiteUrl(env.VITE_SITE_URL)

  return {
    base,
    plugins: [react(), siteHtmlPlugin(siteUrl), stripCspInDev()],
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
