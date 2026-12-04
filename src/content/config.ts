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
  phone: '+91 95670 45213',
  phoneHref: '+919567045213',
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
    url: '', // PLACEHOLDER — add your real profile URL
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

// CV is hosted on Google Drive. The download URL is used for the buttons;
// the original view URL is kept for reference:
// https://drive.google.com/file/d/1UJBOPA1hN7wQhDqPXRuaygy9R_P8eslL/view?usp=sharing
const CV_FILE_ID = '1UJBOPA1hN7wQhDqPXRuaygy9R_P8eslL'

export const resume = {
  label: 'Download CV',
  href: `https://drive.google.com/uc?export=download&id=${CV_FILE_ID}`,
  viewHref: `https://drive.google.com/file/d/${CV_FILE_ID}/view?usp=sharing`,
  external: true,
  available: true,
} as const

export const visibleOptionalLinks = optionalLinks.filter((link) => link.url.trim().length > 0)

export const siteMeta = {
  title: 'Afthab K S — Entry-Level Cybersecurity | SOC Analyst & Jr. Penetration Tester',
  shortTitle: 'Afthab K S / Incident Case File',
  description:
    'Cybersecurity graduate in Palakkad, Kerala. Hands-on training in VAPT, web application security, OWASP Top 10, security monitoring and log analysis. Open to entry-level roles.',
  caseId: 'AKS-2026',
  url: __SITE_URL__,
} as const
