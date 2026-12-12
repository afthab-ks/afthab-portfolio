# Afthab K S — Incident Case File

A static, single-page cybersecurity portfolio for **Afthab K S**, built as an incident
case file rather than a conventional résumé site. It targets entry-level SOC analyst,
security analyst and junior penetration tester roles.

The site uses only supplied facts. It contains no invented employers, clients,
certifications, metrics, testimonials, bug bounties or CVEs.

## Stack

- Vite 8 + React 19 + TypeScript
- Tailwind CSS 3 with a small custom design-token layer
- Self-hosted variable fonts (Newsreader for display, Instrument Sans for UI)
- Markdown write-ups parsed at build time
- No backend, database, contact form, analytics, trackers, external fonts or runtime CDN
  requests
- CSS/SVG animation only; no animation library in the production bundle

## Quick start

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

On Windows, if PowerShell blocks `npm.ps1`, use `npm.cmd` instead:

```powershell
npm.cmd install
npm.cmd run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite dev server |
| `npm run build` | Type-check and build `dist/` (also regenerates SEO files) |
| `npm run preview` | Serve the production build locally on port 4173 |
| `npm run lint` | Run ESLint |
| `npm run check` | Run lint, then build |
| `npm run assets` | Regenerate the OG image and favicon set |

## Configuration

Copy `.env.example` to `.env` and set:

```dotenv
VITE_SITE_URL=https://your-domain.example
VITE_BASE_PATH=/
```

- `VITE_SITE_URL` is the public origin, for example
  `https://afthab-ks.github.io/afthab-portfolio`. It is used for the canonical URL,
  Open Graph/Twitter URLs, JSON-LD, `robots.txt`, `sitemap.xml` and `llms.txt`. If it is
  unset or still the reserved `your-domain.example` placeholder, the build omits the
  canonical tag, `og:url`, `og:image`, `twitter:image` and the sitemap rather than
  publishing a fake domain.
- `VITE_BASE_PATH` is the public base path. Keep `/` for a root domain. For a GitHub
  Pages project site use `/<repository-name>/`.
- Changing either value requires a rebuild because the SEO files are generated in the
  `prebuild` step.

### CV

CV handling is controlled by `resume.mode` in `src/content/config.ts`. The default is
`'request'`.

```ts
const CV_FILE_ID = '1UJBOPA1hN7wQhDqPXRuaygy9R_P8eslL'

export const resume = {
  mode: 'request', // 'request' | 'link'
  requestEmailSubject: 'CV request - Afthab K S',
  driveViewHref: `https://drive.google.com/file/d/${CV_FILE_ID}/view?usp=sharing`,
}
```

- `'request'`: the Hero, Profile, Contact and command palette actions show **Request CV** and
  open a prefilled `mailto:` to `identity.email` with the subject above and the body
  “Hello Afthab, could you please share your CV? Thank you.” No Google Drive sharing is
  required in this mode.
- `'link'`: the same actions show **View CV** and open `driveViewHref` (the Drive `/view`
  page, not a download URL) in a new tab. The Drive file must be shared as
  **Anyone with the link: Viewer** so signed-out visitors can view it.

If the file ID changes, update `CV_FILE_ID` only and rebuild. Switching modes also requires
a rebuild.

### Optional profile links

The GitHub and TryHackMe profiles are linked from Hero, Contact and the JSON-LD `sameAs`
data. Hack The Box and PortSwigger Academy remain empty placeholders in
`src/content/config.ts`. The UI filters out empty entries, so add a real URL to make a link
appear and leave it empty to keep it hidden.

## Content

Start with [CONTENT_GUIDE.md](CONTENT_GUIDE.md) before editing copy.

| File | Content |
| --- | --- |
| `src/content/config.ts` | Name, headline, contact details, optional links, résumé and site metadata |
| `src/content/profile.ts` | Summary, current focus, target roles, facts, skills and languages |
| `src/content/skills.ts` | Five attack-surface nodes, tools, evidence and related skills |
| `src/content/projects.ts` | Mini SOC and ParkEase project records, plus sample alert data |
| `src/content/training.ts` | Traineeship, education, certification and activity |
| `src/content/writeups/*.md` | Markdown field notes |
| `src/content/writeups/_template.md` | Copy this file to start a write-up; files beginning with `_` are ignored |

Write-ups are discovered at build time. Add a `.md` file, rebuild, and it appears in
Case 05. Use `draft: true` to keep a note out of the build. Detail pages use
`#/writeups/<slug>` so the site stays compatible with static hosts.

## Structure

```text
public/                 Static assets, headers, security.txt, generated SEO files
scripts/
  generate-assets.mjs   OG image, favicons and Apple touch icon
  generate-seo.mjs      robots, sitemap, manifest, llms.txt
src/
  assets/fonts/         Self-hosted WOFF2 files and licences
  components/           Page sections and interactive case-file UI
  content/              Typed content and Markdown discovery
  hooks/                Routing and theme state
  lib/                  Clipboard helper
  pages/                Lazy-loaded write-up page
  index.css             Tokens, layout, components and motion
index.html              Metadata, JSON-LD, theme bootstrap, noscript fallback
```

## Security

- Strict Content Security Policy with `script-src 'self'`, `style-src 'self'`,
  `object-src 'none'` and no third-party origins. It ships as a `<meta http-equiv>` tag
  in `index.html`, so it also applies on GitHub Pages, and as a response header in
  `public/_headers` and `vercel.json` where the host supports headers.
- The header versions add `frame-ancestors 'none'`, which browsers ignore inside a
  `<meta>` tag.
- Response headers are defined in `public/_headers` (Netlify) and `vercel.json`
  (Vercel): CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy` and COOP.
- No inline executable scripts. Theme initialisation is the external
  `public/theme-init.js`. The inline JSON-LD block is non-executable structured data and
  produced no CSP violations in a browser test with the production header applied.
- No analytics, advertising pixels, third-party scripts, external fonts or runtime CDN
  requests.
- Markdown is rendered with `marked` and sanitised with DOMPurify; `style`, `script`,
  `iframe`, `form`, `object` and `embed` are forbidden.
- `/.well-known/security.txt` is included. Its `Expires` value is kept under 12 months,
  so renew it yearly by updating `public/.well-known/security.txt` and rebuilding.

GitHub Pages cannot set custom response headers. The meta CSP still applies there;
HSTS and the remaining header rules require Netlify, Vercel, Cloudflare Pages or another
host that supports header rules.

## Deployment

### Netlify

`netlify.toml` builds with `npm run build` and publishes `dist`. Netlify reads the copied
`_headers` file from the publish root. Set `VITE_SITE_URL` and `VITE_BASE_PATH` in
**Site configuration → Environment variables** before the first build.

### Vercel

`vercel.json` sets the build command, output directory and response headers. Deploy the
repository and set `VITE_SITE_URL` in the project environment variables before building.

### GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

1. Push the repository to GitHub.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Run the workflow (or push to `main`) and wait for the deployment to finish.

The workflow derives the URL and base path from the repository name:

- a repository named `<username>.github.io` deploys at the root (`/`);
- any other repository deploys at `/<repository-name>/`.

`public/.nojekyll` keeps GitHub Pages from processing the output with Jekyll, which
preserves `/.well-known/` and other special files.

Because hash routing is used, no SPA rewrite rule is needed. GitHub Pages cannot apply the
CSP, HSTS or other response headers from `_headers`/`vercel.json`; use Netlify, Vercel or
Cloudflare Pages if those headers are required.

### Other static hosts

Upload `dist/` and configure equivalent response headers at the host or CDN. Set
`VITE_BASE_PATH` correctly for subpath hosting, then rebuild.

## Verification

Final local results (Lighthouse 13, Chrome headless, production preview):

| Category | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 98 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| Agentic Browsing | 98 | 98 |

Performance varies with hardware and network. Re-run Lighthouse after adding content or
changing the bundle:

```bash
npm run build
npm run preview
npx lighthouse http://localhost:4173/ --chrome-path="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

The main JavaScript bundle is about **88 KB gzip**; the lazy write-up page is about
**30 KB gzip**. Total shipped JavaScript is under 200 KB gzip.

Additional checks completed:

- `npm run lint` passes.
- `npm run build` passes.
- No console errors or failed requests in the production preview.
- No horizontal overflow at 360 px, 390 px or 1440 px.
- axe-core found zero violations in both the dark and light themes at all three widths.
- Skip link, command palette, theme persistence, hash navigation, focus states and
  reduced-motion behaviour verified in Chrome.
- CSP test with the production meta tag produced zero `securitypolicyviolation` events at
  360 px, 390 px and 1440 px.

## Known limitations

- When `VITE_SITE_URL` is unset, URL-only metadata (canonical, social image, sitemap) is
  omitted. Set it before publishing so search engines and link previews get absolute URLs.
- In the default `'request'` CV mode, the CV is not downloadable from the site; visitors
  request it by email. If `resume.mode` is switched to `'link'`, availability depends on the
  Google Drive sharing permissions.
- Optional Hack The Box and PortSwigger links are empty and hidden.
- There are no published write-ups yet; Case 05 shows an intentional pending state.
- GitHub Pages serves the meta CSP but not the response headers (HSTS, `X-Frame-Options`,
  COOP) configured for Netlify and Vercel.
