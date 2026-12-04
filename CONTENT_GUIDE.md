# Content Guide

This site is a factual case file. Every claim must come from Afthab’s supplied history,
coursework, labs or training. Do not add anything that cannot be verified.

## The accuracy rule

Allowed:

- Work, training, coursework and personal lab projects.
- Tools and techniques actually used in those labs.
- Education, certifications and volunteer activity that can be evidenced.
- Clearly labelled demonstrations, such as the **Simulated sample data** alert feed.

Not allowed:

- Invented employers, clients, freelance work, testimonials or references.
- Made-up metrics, alert volumes, detection rates, salary figures or “improvements”.
- Bug bounties, CVEs, Hall of Fame entries or responsible-disclosure credits.
- Certifications that have not been earned.
- Claims that lab work was production work.
- Real client data, flags, credentials or personal data in write-ups.

When unsure, leave the item out. A shorter truthful page is better than a longer
speculative one.

## Where content lives

### Identity and contact — `src/content/config.ts`

Contains name, headline, location, email, phone and LinkedIn. These are the only contact
methods; there is no form and no backend.

`optionalLinks` contains the GitHub profile plus empty placeholders for TryHackMe, Hack
The Box and PortSwigger Academy. Empty URLs are filtered out automatically. Add a real URL
only when the profile exists.

`resume` holds the CV link. The CV is a Google Drive file; change `CV_FILE_ID` to point at a
different document. The Hero, Profile, Contact and command-palette actions all read from
this one object.

### Profile — `src/content/profile.ts`

Contains:

- the short professional summary,
- current focus,
- target roles,
- dossier facts (education, base, current training, certification),
- working-style traits,
- languages.

Keep the dossier facts consistent with the Training section and the JSON-LD in
`index.html`.

### Attack surface — `src/content/skills.ts`

Five nodes: Web App Security, Network, Monitoring / SIEM, Scripting, Linux.

Each node has a short label, code, focus sentence, tools, lab evidence and related skills.
Evidence must describe something actually done in a lab or course. The map is decorative
and interactive; the plain-text list is the accessible fallback.

### Projects — `src/content/projects.ts`

Two projects are documented:

1. **Mini SOC** — Wazuh, Python alert prioritisation, Gemini explanations, Grafana
   reporting, NetAlertX local visibility. The five stages and the analyst-verdict rule
   are factual.
2. **ParkEase** — smart parking and vehicle-service platform with GPS slot search, number
   plate detection, automated fees and role-based access.

The alert feed is static sample data. Its label must stay exactly **“Simulated sample
data”**. Do not describe it as live telemetry.

### Training — `src/content/training.ts`

Current entries:

- Student Trainee (Ethical Hacking), Offenso Hackers Academy, Jan 2026 – Present.
- B.Sc. Computer Science, University of Calicut, 2023 – March 2026.
- Introduction to Cybersecurity, Cisco Networking Academy.
- Volunteer, Event Horizon: The Cyber Olympics 2026, Offenso Calicut.

Only add a certification when the certificate has been issued. Distinguish “in progress”
from “completed”.

### Write-ups — `src/content/writeups/`

Write-ups are Markdown files discovered at build time. Files beginning with `_` are
ignored, which is why `_template.md` is safe to keep.

Create `src/content/writeups/my-note.md`:

```markdown
---
title: "A clear, specific title"
date: "2026-04-12"
summary: "One sentence for the card."
tags: ["Web", "OWASP Top 10"]
draft: false
---

# Context

What was tested, in what lab, and under what rules.

## Findings

What was observed. Include evidence only if it is safe to publish.

## What I learned

The takeaway, kept factual.
```

Rules:

- Use an ISO date (`YYYY-MM-DD`).
- `draft: true` keeps the note out of the build.
- Do not include flags, credentials, client data, private IPs or screenshots that identify
  a third party.
- Write only about labs and training you are allowed to discuss.
- Rebuild after adding a file. The site is static; there is no CMS.

The first real write-up removes the “First write-ups coming soon” pending state
automatically.

## Visibility rules

| Condition | Result |
| --- | --- |
| Optional link URL is empty | Link hidden everywhere |
| Résumé PDF is missing | Résumé link and palette command hidden |
| No published write-ups | Case 05 shows a pending state |
| Write-up has `draft: true` | Excluded from the build |
| A whole section has no content | Keep the section and show an honest pending/empty state |

Do not fill empty space with sample employers, fake projects or invented metrics.

## Writing style

- Direct, specific and calm. No hype.
- Prefer “trained in”, “built in a lab”, “tested in a lab” over “expert” or “specialist”.
- Keep sentences short. The design already carries the visual drama.
- Use sentence case for body copy; the monospace labels are intentionally uppercase.
- Avoid green “matrix” language, hacker clichés and claims of 24/7 availability.
- Spell out acronyms on first use where helpful (VAPT, SIEM, SOC).

## Before publishing

1. Read every claim against the supplied facts.
2. Check that no placeholder URL or fake PDF remains.
3. Confirm the simulated feed still says **“Simulated sample data”**.
4. Run `npm run check`.
5. Run the deployment checklist in [CHECKLIST.md](CHECKLIST.md).
