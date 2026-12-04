import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import sharp from 'sharp'
import pngToIco from 'png-to-ico'

const root = process.cwd()
const publicDir = resolve(root, 'public')
mkdirSync(publicDir, { recursive: true })

const ink = '#11100e'
const paper = '#f3ecdf'
const muted = '#b9ae9c'
const faint = '#968b7b'
const accent = '#f5b04c'
const line = '#3b352c'

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${accent}" stroke-opacity="0.075" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="${ink}" />
  <rect width="1200" height="630" fill="url(#grid)" />
  <rect x="30" y="30" width="1140" height="570" fill="none" stroke="${line}" />
  <path d="M30 94h1140" stroke="${line}" />
  <path d="M30 540h1140" stroke="${line}" />

  <circle cx="75" cy="62" r="4" fill="${accent}" />
  <text x="92" y="67" fill="${muted}" font-family="Consolas, 'Courier New', monospace" font-size="15" letter-spacing="4">INCIDENT CASE FILE / AKS-2026</text>
  <text x="1125" y="67" text-anchor="end" fill="${accent}" font-family="Consolas, 'Courier New', monospace" font-size="15" letter-spacing="3">OPEN TO ENTRY-LEVEL ROLES</text>

  <text x="72" y="280" fill="${paper}" font-family="Georgia, 'Times New Roman', serif" font-size="132" letter-spacing="-5">Afthab K S</text>

  <rect x="72" y="322" width="70" height="3" fill="${accent}" />
  <text x="72" y="367" fill="${muted}" font-family="Consolas, 'Courier New', monospace" font-size="20" letter-spacing="2">ENTRY-LEVEL CYBERSECURITY</text>
  <text x="72" y="401" fill="${paper}" font-family="Consolas, 'Courier New', monospace" font-size="20" letter-spacing="2">SOC ANALYST / JR. PENETRATION TESTER</text>

  <text x="72" y="501" fill="${faint}" font-family="Consolas, 'Courier New', monospace" font-size="14" letter-spacing="2">PALAKKAD, KERALA, INDIA</text>
  <text x="1125" y="501" text-anchor="end" fill="${faint}" font-family="Consolas, 'Courier New', monospace" font-size="14" letter-spacing="2">WEB PENTESTING · SOC · OWASP TOP 10</text>
  <text x="72" y="577" fill="${muted}" font-family="Consolas, 'Courier New', monospace" font-size="13" letter-spacing="2">B.Sc. COMPUTER SCIENCE / MARCH 2026</text>
  <text x="1125" y="577" text-anchor="end" fill="${accent}" font-family="Consolas, 'Courier New', monospace" font-size="13" letter-spacing="2">CASE FILE / 2026</text>
</svg>
`

const faviconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${ink}" />
  <rect x="32" y="32" width="448" height="448" fill="none" stroke="${line}" stroke-width="8" />
  <path d="M142 386 239 126h34l97 260h-52l-22-64H214l-22 64Z" fill="none" stroke="${paper}" stroke-width="26" stroke-linejoin="round" />
  <path d="M235 255h43" stroke="${paper}" stroke-width="24" stroke-linecap="round" />
  <circle cx="392" cy="120" r="22" fill="${accent}" />
</svg>
`

async function generate() {
  const ogBuffer = Buffer.from(ogSvg)
  const faviconBuffer = Buffer.from(faviconSvg)

  writeFileSync(resolve(publicDir, 'favicon.svg'), faviconSvg.trim())

  await sharp(ogBuffer).png({ compressionLevel: 9 }).toFile(resolve(publicDir, 'og-image.png'))
  await sharp(faviconBuffer).resize(16, 16).png().toFile(resolve(publicDir, 'favicon-16.png'))
  await sharp(faviconBuffer).resize(32, 32).png().toFile(resolve(publicDir, 'favicon-32.png'))
  await sharp(faviconBuffer).resize(180, 180).png().toFile(resolve(publicDir, 'apple-touch-icon.png'))
  await sharp(faviconBuffer).resize(192, 192).png().toFile(resolve(publicDir, 'icon-192.png'))
  await sharp(faviconBuffer).resize(512, 512).png().toFile(resolve(publicDir, 'icon-512.png'))

  const ico = await pngToIco([
    resolve(publicDir, 'favicon-16.png'),
    resolve(publicDir, 'favicon-32.png'),
  ])
  writeFileSync(resolve(publicDir, 'favicon.ico'), ico)

  console.log('Generated og-image.png, favicon set, and apple-touch-icon.png')
}

generate().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
