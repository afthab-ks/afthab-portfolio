export interface TrainingItem {
  kind: 'Traineeship' | 'Education' | 'Certification' | 'Activity'
  period: string
  title: string
  organisation: string
  bullets: readonly string[]
}

export const training: readonly TrainingItem[] = [
  {
    kind: 'Traineeship',
    period: 'Jan 2026 — Present',
    title: 'Student Trainee (Ethical Hacking)',
    organisation: 'Offenso Hackers Academy',
    bullets: [
      'Performed network enumeration, vulnerability assessment and privilege escalation exercises in lab environments, including Active Directory.',
      'Tested web applications for OWASP Top 10 vulnerabilities and authentication weaknesses using Burp Suite on PortSwigger Academy and TryHackMe.',
      'Exploited and documented lab machines on VulnHub and Hack The Box using Nmap, Metasploit and Wireshark on Kali Linux.',
    ],
  },
  {
    kind: 'Education',
    period: '2023 — March 2026',
    title: 'B.Sc. Computer Science',
    organisation: 'University of Calicut',
    bullets: [],
  },
  {
    kind: 'Certification',
    period: '',
    title: 'Offenso Certified Security Professional (OCSP)',
    organisation: 'Offenso Hackers Academy',
    bullets: [],
  },
  {
    kind: 'Certification',
    period: '',
    title: 'Introduction to Cybersecurity',
    organisation: 'Cisco Networking Academy',
    bullets: [],
  },
  {
    kind: 'Activity',
    period: '2026',
    title: 'Event Horizon: The Cyber Olympics 2026',
    organisation: 'Participant · cybersecurity CTF hosted by Offenso Calicut',
    bullets: [],
  },
] as const
