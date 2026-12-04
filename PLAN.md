# PLAN — Afthab K S / Incident Case File

## Design concept

The portfolio is framed as an **incident case file**, not a conventional résumé site. The visitor opens a working file about a cybersecurity graduate: numbered exhibits, status stamps, verified facts, lab evidence, and a clear chain of custody from training to projects.

**Tone:** quiet, editorial, forensic. No matrix green, no fake terminal chrome, no stock hacker photography.

**Palette**

- Deep ink / graphite: `#11100e` (dark default)
- Warm paper: `#f4efe6` (light theme)
- Warm off-white text: `#f3ecdf`
- One accent only — amber / signal orange: `#f5b04c` dark, `#924a00` light
- Muted warm grey for secondary copy and rules

**Type**

- Display: Newsreader Variable (self-hosted serif) for large editorial statements
- Body/UI: Instrument Sans Variable (self-hosted sans) for legibility
- Labels: system monospace, used sparingly for case numbers, status, and metadata

**Motion**

- Hero redaction bars lift to reveal the name and headline in under 1.2 s
- Quiet hover/focus transitions, animated architecture packets, sample-feed priority marks
- Everything stops under `prefers-reduced-motion: reduce`; no scroll-jacking or parallax
- `prefers-color-scheme` sets the initial theme; the toggle persists a choice

**Surfaces**

- Subtle paper grain (CSS/SVG data URI), thin rules, generous whitespace
- Case-file rail with numbered exhibits and status stamps
- No third-party runtime assets, trackers, or analytics

## Information architecture

1. Hero — name, exact headline, location, status, primary actions
2. Case 01 / Profile — summary, education, training, languages, working style
3. Case 02 / Attack Surface — interactive SVG skill map + accessible list
4. Case 03 / Projects — Mini SOC architecture + simulated alert feed; ParkEase
5. Case 04 / Training — Offenso traineeship, education, certification, volunteer activity
6. Case 05 / Write-ups — tasteful empty state; Markdown-powered cards and pages
7. Case 06 / Contact — email, phone, LinkedIn, résumé; no form
8. Security posture footer — site hardening, `security.txt`, installable summary

## File structure

```text
/
├─ PLAN.md
├─ README.md
├─ CONTENT_GUIDE.md
├─ CHECKLIST.md
├─ index.html                  SEO / OG / JSON-LD / theme bootstrap
├─ site config                  .env (domain, base path)
├─ public/
│  ├─ _headers                 Netlify security headers + CSP
│  ├─ .well-known/security.txt
│  ├─ .well-known/ard.json     generated agentic resource manifest
│  ├─ robots.txt, sitemap.xml, llms.txt, site.webmanifest
│  ├─ favicon set, og-image.png
│  └─ (CV is hosted on Google Drive; see src/content/config.ts)
├─ scripts/
│  ├─ generate-assets.mjs      OG image + favicon set
│  └─ generate-seo.mjs         robots, sitemap, manifest, llms.txt, ARD manifest
├─ src/
│  ├─ assets/fonts/            self-hosted WOFF2 files + licences
│  ├─ components/              page sections + interactive pieces
│  ├─ content/
│  │  ├─ config.ts             single source of truth + empty link placeholders
│  │  ├─ profile.ts            profile facts
│  │  ├─ skills.ts             attack-surface nodes
│  │  ├─ projects.ts           Mini SOC + ParkEase
│  │  ├─ training.ts           traineeship, education, certification, activity
│  │  ├─ writeups.ts           Markdown discovery + frontmatter parser
│  │  └─ writeups/             one .md file per write-up; `_template.md` ignored
│  ├─ hooks/                   theme + hash route
│  ├─ pages/WriteupPage.tsx    lazy-loaded Markdown renderer
│  ├─ App.tsx
│  └─ index.css
├─ tailwind.config.ts
├─ vite.config.ts
├─ vercel.json
└─ netlify.toml
```

## Content model

- **Verified facts only.** Every string comes from the supplied CONTENT brief. No invented employer, client, metric, testimonial, CVE, bounty, or certification.
- `src/content/config.ts` is the only place for identity, contact details, and optional links.
- Optional links are empty strings. The UI conditionally renders them; no dead buttons.
- The résumé button and command are rendered only when the PDF exists at build time.
- Write-ups are discovered from `src/content/writeups/*.md` with simple frontmatter:
  `title`, `date`, `summary`, `tags`, `draft`. Files beginning with `_` are ignored.
- Sample SOC alerts are static demo content, labelled **“Simulated sample data”** in the UI and never presented as live telemetry.
- The footer's security posture describes only what is actually configured in this project.

## Quality targets

- WCAG 2.1 AA: contrast, focus-visible, keyboard operation, semantic landmarks, skip link, reduced motion
- Responsive from 360 px; diagram scroll containers are labelled and keyboard reachable
- Lighthouse 95+ in Performance, Accessibility, Best Practices, SEO
- JS target under 200 KB gzip; write-up renderer and heavy code split
- Strict CSP with no inline executable scripts; static hosting; no backend
- Netlify and Vercel headers; deployment notes for GitHub Pages
