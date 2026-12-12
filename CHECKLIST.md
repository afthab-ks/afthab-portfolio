# Final Checklist

Use this before publishing or after changing content, dependencies or hosting.

## 1. Content accuracy

- [ ] Every claim comes from supplied facts, coursework, labs or training.
- [ ] No invented employers, clients, metrics, testimonials, bug bounties, CVEs or
      certifications.
- [ ] Offenso traineeship dates and B.Sc. dates are correct.
- [ ] Target roles match the roles actually being sought.
- [ ] Lab work is described as lab work, not production work.
- [ ] The alert feed is still labelled exactly **“Simulated sample data”**.
- [ ] No real client data, flags, credentials or private screenshots appear in write-ups.

## 2. Required placeholders resolved

- [ ] `VITE_SITE_URL` in `.env` is the real HTTPS domain, not
      `https://your-domain.example`.
- [ ] `VITE_BASE_PATH` matches the host (`/` for a root domain, `/<repo>/` for a GitHub
      Pages project site).
- [ ] If `resume.mode` is `'link'`, the Google Drive CV is shared
      **Anyone with the link: Viewer** while signed out. In the default `'request'` mode no
      Drive sharing is needed.
- [ ] Optional Hack The Box and PortSwigger URLs filled only if the profiles are real;
      otherwise left empty.
- [ ] No draft or placeholder write-up is published.
- [ ] No `TODO`, `PLACEHOLDER` or `your-domain.example` remains in `dist/`.

Search the built output for leftovers:

```powershell
Get-ChildItem -Recurse -File dist |
  Select-String -Pattern "your-domain\.example|PLACEHOLDER|TODO"
```

## 3. Build and lint

```bash
npm install
npm run lint
npm run build
```

- [ ] `npm run lint` exits 0.
- [ ] `npm run build` exits 0.
- [ ] `dist/index.html`, `dist/assets/` and the SEO files exist.
- [ ] The build log shows the main bundle around 88 KB gzip and the lazy write-up chunk
      around 30 KB gzip.
- [ ] `npm run assets` has been run if the OG image or favicon artwork changed.

## 4. Local production preview

```bash
npm run preview
```

Open `http://localhost:4173/`.

- [ ] Page loads with no console errors.
- [ ] No failed network requests.
- [ ] No request leaves the site origin (fonts, scripts, images are all local).
- [ ] Theme starts dark by default, unless the OS prefers light.
- [ ] Theme toggle changes theme and survives reload.
- [ ] `prefers-reduced-motion: reduce` removes the hero redaction reveal, stops the SOC
      packet animation and disables smooth scrolling.
- [ ] No horizontal scrolling at 360 px, 390 px, 768 px, 1024 px and 1440 px.
- [ ] The mobile “Index” button opens the command palette.
- [ ] `Ctrl+K` / `Cmd+K` opens the palette; `Esc` closes it.
- [ ] Palette includes section jumps, copy email and theme toggle.
- [ ] Résumé command appears only when the PDF exists.
- [ ] Copy email shows a success or failure notice.
- [ ] Header links scroll to the correct sections with the sticky header offset.
- [ ] Skip link appears on first Tab and moves focus to `main`.
- [ ] Skill-map nodes work with mouse, Tab, Enter and Space; focus ring is visible.
- [ ] Write-up route `#/writeups/<slug>` works; unknown slugs show the not-found note.
- [ ] `/.well-known/security.txt` is reachable.
- [ ] `robots.txt`, `sitemap.xml`, `site.webmanifest` and `llms.txt` are reachable.

## 5. Lighthouse

Run against the production preview, not the dev server:

```powershell
npx.cmd lighthouse http://localhost:4173/ `
  --chrome-path="C:\Program Files\Google\Chrome\Application\chrome.exe" `
  --chrome-flags="--headless=new --no-sandbox --disable-gpu"

npx.cmd lighthouse http://localhost:4173/ --preset=desktop `
  --chrome-path="C:\Program Files\Google\Chrome\Application\chrome.exe" `
  --chrome-flags="--headless=new --no-sandbox --disable-gpu"
```

- [ ] Mobile: Performance 95+, Accessibility 95+, Best Practices 95+, SEO 95+.
- [ ] Desktop: Performance 95+, Accessibility 95+, Best Practices 95+, SEO 95+.
- [ ] No new accessibility violations.
- [ ] No unexpected third-party requests.
- [ ] Total JavaScript stays under 200 KB gzip if possible.

Reference result from the final local run:

| Category | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 98 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| Agentic Browsing | 98 | 98 |

## 6. Security headers

Headers are configured in `public/_headers` (Netlify) and `vercel.json` (Vercel). The
local Vite preview does **not** apply them, so verify on the deployed host.

```powershell
curl.exe -I https://your-domain.example/
```

- [ ] `Content-Security-Policy` is present and starts with `default-src 'self'`.
- [ ] `frame-ancestors 'none'` is present.
- [ ] `X-Content-Type-Options: nosniff`.
- [ ] `X-Frame-Options: DENY`.
- [ ] `Referrer-Policy: strict-origin-when-cross-origin`.
- [ ] `Permissions-Policy` disables camera, microphone, geolocation, payment and USB.
- [ ] `Strict-Transport-Security` is present after HTTPS is confirmed working.
- [ ] No `securitypolicyviolation` events in the browser console.
- [ ] `/.well-known/security.txt` returns 200 with the correct content type.

If deploying to GitHub Pages, custom headers are not available. Use a host that supports
header rules, or document the limitation. The included GitHub Actions workflow deploys the
site automatically, but cannot add these headers.

## 7. SEO and sharing

- [ ] `<title>` and meta description are correct.
- [ ] Canonical URL uses the real domain.
- [ ] Open Graph and Twitter image URLs resolve.
- [ ] `og-image.png` is 1200×630 and looks correct when shared.
- [ ] JSON-LD `Person` data matches the visible page.
- [ ] `sitemap.xml` lists the canonical home URL.
- [ ] `robots.txt` points to the sitemap.
- [ ] Favicon, Apple touch icon and web manifest load.
- [ ] `llms.txt` uses the real domain.

## 8. Post-deploy smoke test

- [ ] Home page loads over HTTPS.
- [ ] All six case sections are present.
- [ ] Header navigation and command palette work on the deployed URL.
- [ ] Theme toggle and localStorage persistence work.
- [ ] CV action matches `resume.mode`: **Request CV** opens a prefilled email in
      `'request'` mode; **View CV** opens the Drive `/view` page in a new tab in `'link'`
      mode.
- [ ] LinkedIn and email links work.
- [ ] Mobile layout works at 360 px.
- [ ] Lighthouse passes on the deployed URL.
- [ ] Security headers are present.
- [ ] No mixed-content warnings.

## 9. Intentional limitations to communicate

- The domain placeholder must be replaced before launch.
- The default CV mode is `'request'`, so the CV is not downloadable from the site.
  Switching `resume.mode` to `'link'` makes it depend on Google Drive sharing permissions.
- Optional Hack The Box and PortSwigger links are hidden until real URLs are provided.
- There are no write-ups yet; the pending state is deliberate.
- GitHub Pages cannot enforce the configured security headers.
