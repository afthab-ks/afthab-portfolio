/**
 * CONTENT CONFIGURATION — edit identity and contact details here.
 *
 * OPTIONAL LINKS
 * Leave a string empty until you have a real URL. The UI hides it automatically.
 * Do not add invented profiles, certifications, or claims.
 */

export const identity = {
  name: 'Afthab K S',
  headline: 'Entry-Level Cybersecurity | SOC Analyst | Jr. Penetration Tester',
  location: 'Palakkad, Kerala, India',
  email: 'afthabksofficial@gmail.com',
  linkedin: 'https://linkedin.com/in/afthab-ks',
} as const

export const optionalLinks = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/afthab-ks',
  },
  {
    id: 'tryhackme',
    label: 'TryHackMe',
    url: 'https://tryhackme.com/p/afthab.',
  },
  {
    id: 'hackthebox',
    label: 'Hack The Box',
    url: '', // PLACEHOLDER — add your real profile URL
  },
  {
    id: 'portswigger',
    label: 'PortSwigger Academy',
    url: '', // PLACEHOLDER — add your real profile URL
  },
] as const

// CV handling switch:
// - 'request' shows "Request CV" buttons that open a prefilled email to identity.email.
// - 'link' shows "View CV" buttons that open the Google Drive /view page in a new tab.
// The Drive file only needs "Anyone with the link: Viewer" sharing in 'link' mode.
const CV_FILE_ID = '1UJBOPA1hN7wQhDqPXRuaygy9R_P8eslL'

export type ResumeMode = 'request' | 'link'

export const resume: {
  mode: ResumeMode
  requestEmailSubject: string
  driveViewHref: string
} = {
  mode: 'request',
  requestEmailSubject: 'CV request - Afthab K S',
  driveViewHref: `https://drive.google.com/file/d/${CV_FILE_ID}/view?usp=sharing`,
}

const resumeRequestBody = 'Hello Afthab, could you please share your CV? Thank you.'

export const resumeAction =
  resume.mode === 'request'
    ? {
        label: 'Request CV',
        href: `mailto:${identity.email}?subject=${encodeURIComponent(resume.requestEmailSubject)}&body=${encodeURIComponent(resumeRequestBody)}`,
        external: false,
      }
    : {
        label: 'View CV',
        href: resume.driveViewHref,
        external: true,
      }

export const visibleOptionalLinks = optionalLinks.filter((link) => link.url.trim().length > 0)

export const siteMeta = {
  title: 'Afthab K S — Entry-Level Cybersecurity | SOC Analyst & Jr. Penetration Tester',
  shortTitle: 'Afthab K S / Incident Case File',
  description:
    'Cybersecurity graduate in Palakkad, Kerala. Hands-on training in VAPT, web application security, OWASP Top 10, security monitoring and log analysis. Open to entry-level roles.',
  caseId: 'AKS-2026',
  url: __SITE_URL__,
} as const
