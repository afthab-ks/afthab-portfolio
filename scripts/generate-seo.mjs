import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

try {
  process.loadEnvFile?.('.env')
} catch {
  // .env is optional. Without a real site URL, URL-only files are omitted.
}

const configuredUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')
const siteUrl =
  /^https?:\/\//i.test(configuredUrl) && !/your-domain\.example/i.test(configuredUrl)
    ? configuredUrl
    : ''
const base = (process.env.VITE_BASE_PATH || '/').replace(/\/+$/, '')
const linkBase = siteUrl || base
const today = new Date().toISOString().slice(0, 10)
const publicDir = resolve(process.cwd(), 'public')

const robots = siteUrl
  ? `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`
  : `User-agent: *
Allow: /
`

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`

const llms = `# Afthab K S — Incident Case File

> Entry-level cybersecurity portfolio of Afthab K S, a Computer Science graduate in
> Palakkad, Kerala, India. Hands-on training in VAPT, web application security,
> OWASP Top 10, security monitoring and log analysis.

## Case file sections

- [Profile](${linkBase}/#profile): education, current training, target roles and working style.
- [Attack Surface](${linkBase}/#skills): web application security, networking, monitoring/SIEM, scripting and Linux.
- [Projects](${linkBase}/#projects): Mini SOC monitoring lab and the ParkEase parking platform.
- [Training](${linkBase}/#training): Offenso Hackers Academy traineeship, B.Sc. Computer Science, Cisco certification and volunteer activity.
- [Write-ups](${linkBase}/#writeups): field notes, currently pending.
- [Contact](${linkBase}/#contact): email and LinkedIn.

## Machine-readable

- [Sitemap](${linkBase}/sitemap.xml)
- [Security policy](${linkBase}/.well-known/security.txt)

All claims describe training, coursework and lab work only. No production clients, bug
bounties, CVEs or statistics are claimed.
`

const manifest = {
  name: 'Afthab K S — Incident Case File',
  short_name: 'AKS Case File',
  description:
    'Entry-level cybersecurity portfolio of Afthab K S — SOC analyst and junior penetration tester in training.',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#11100e',
  theme_color: '#11100e',
  icons: [
    { src: `${base}/icon-192.png`, sizes: '192x192', type: 'image/png' },
    { src: `${base}/icon-512.png`, sizes: '512x512', type: 'image/png' },
    { src: `${base}/favicon.svg`, sizes: 'any', type: 'image/svg+xml' },
  ],
}

mkdirSync(resolve(publicDir, '.well-known'), { recursive: true })

writeFileSync(resolve(publicDir, 'robots.txt'), robots)
writeFileSync(resolve(publicDir, 'site.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`)
writeFileSync(resolve(publicDir, 'llms.txt'), llms)

if (siteUrl) {
  writeFileSync(resolve(publicDir, 'sitemap.xml'), sitemap)
} else {
  // Remove a previously generated sitemap so no stale or placeholder domain ships.
  rmSync(resolve(publicDir, 'sitemap.xml'), { force: true })
}

console.log(
  siteUrl
    ? `Generated robots.txt, sitemap.xml, site.webmanifest and llms.txt for ${siteUrl}`
    : 'Generated robots.txt, site.webmanifest and llms.txt (no VITE_SITE_URL configured)',
)
