import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

try {
  process.loadEnvFile?.('.env')
} catch {
  // .env is optional; the reserved placeholder is used until it is filled.
}

const siteUrl = (process.env.VITE_SITE_URL || 'https://your-domain.example').replace(/\/+$/, '')
const base = (process.env.VITE_BASE_PATH || '/').replace(/\/*$/, '/')
const today = new Date().toISOString().slice(0, 10)
const publicDir = resolve(process.cwd(), 'public')

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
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

- [Profile](${siteUrl}/#profile): education, current training, target roles and working style.
- [Attack Surface](${siteUrl}/#skills): web application security, networking, monitoring/SIEM, scripting and Linux.
- [Projects](${siteUrl}/#projects): Mini SOC monitoring lab and the ParkEase parking platform.
- [Training](${siteUrl}/#training): Offenso Hackers Academy traineeship, B.Sc. Computer Science, Cisco certification and volunteer activity.
- [Write-ups](${siteUrl}/#writeups): field notes, currently pending.
- [Contact](${siteUrl}/#contact): email, phone and LinkedIn.

## Machine-readable

- [Sitemap](${siteUrl}/sitemap.xml)
- [Security policy](${siteUrl}/.well-known/security.txt)
- [Agentic resource discovery](${siteUrl}/.well-known/ard.json)

All claims describe training, coursework and lab work only. No production clients, bug
bounties, CVEs or statistics are claimed.
`

const ard = {
  entries: [
    {
      identifier: `urn:air:${new URL(siteUrl).hostname}:portfolio`,
      displayName: 'Afthab K S — Incident Case File',
      type: 'text/html',
      url: `${siteUrl}/`,
      description:
        'Entry-level cybersecurity portfolio covering web application security, VAPT training, security monitoring, and a five-stage Mini SOC lab.',
      representativeQueries: [
        'entry-level cybersecurity portfolio',
        'SOC analyst and junior penetration tester portfolio',
        'Mini SOC Wazuh Python Gemini Grafana lab',
      ],
      capabilities: ['portfolio', 'case-study', 'resume'],
      tags: ['cybersecurity', 'soc', 'penetration-testing', 'owasp-top-10'],
    },
  ],
}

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
    { src: `${base}icon-192.png`, sizes: '192x192', type: 'image/png' },
    { src: `${base}icon-512.png`, sizes: '512x512', type: 'image/png' },
    { src: `${base}favicon.svg`, sizes: 'any', type: 'image/svg+xml' },
  ],
}

mkdirSync(resolve(publicDir, '.well-known'), { recursive: true })

writeFileSync(resolve(publicDir, 'robots.txt'), robots)
writeFileSync(resolve(publicDir, 'sitemap.xml'), sitemap)
writeFileSync(resolve(publicDir, 'site.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`)
writeFileSync(resolve(publicDir, 'llms.txt'), llms)
writeFileSync(resolve(publicDir, '.well-known', 'ard.json'), `${JSON.stringify(ard, null, 2)}\n`)

console.log(
  `Generated robots.txt, sitemap.xml, site.webmanifest, llms.txt and ARD manifest for ${siteUrl}`,
)
