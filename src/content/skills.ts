export interface SkillNode {
  id: 'web' | 'network' | 'monitoring' | 'scripting' | 'linux'
  label: string
  shortLabel: [string, string]
  code: string
  x: number
  y: number
  focus: string
  tools: readonly string[]
  evidence: readonly string[]
  related: readonly string[]
}

export const skillNodes: readonly SkillNode[] = [
  {
    id: 'web',
    label: 'Web App Security',
    shortLabel: ['WEB APP', 'SECURITY'],
    code: 'WEB',
    x: 400,
    y: 88,
    focus:
      'Testing web applications for common vulnerability classes and authentication weaknesses.',
    tools: ['Burp Suite', 'PortSwigger Academy', 'TryHackMe'],
    evidence: [
      'Tested web applications for OWASP Top 10 vulnerabilities and authentication weaknesses using Burp Suite on PortSwigger Academy and TryHackMe.',
      'Currently practising web application testing with Burp Suite and PortSwigger labs.',
    ],
    related: ['Penetration Testing', 'Vulnerability Assessment', 'OWASP Top 10'],
  },
  {
    id: 'network',
    label: 'Network',
    shortLabel: ['NETWORK', '& TCP/IP'],
    code: 'NET',
    x: 650,
    y: 206,
    focus:
      'Network enumeration, traffic inspection and TCP/IP fundamentals in lab environments.',
    tools: ['Nmap', 'Wireshark', 'Metasploit'],
    evidence: [
      'Performed network enumeration and vulnerability assessment exercises in lab environments, including Active Directory.',
      'Exploited and documented lab machines on VulnHub and Hack The Box using Nmap, Metasploit and Wireshark on Kali Linux.',
    ],
    related: ['TCP/IP Networking', 'Vulnerability Assessment', 'Active Directory'],
  },
  {
    id: 'monitoring',
    label: 'Monitoring / SIEM',
    shortLabel: ['MONITORING', '/ SIEM'],
    code: 'MON',
    x: 560,
    y: 416,
    focus:
      'Security monitoring, alert triage and dashboards built around Windows events and file changes.',
    tools: ['Wazuh SIEM', 'Grafana', 'Python'],
    evidence: [
      'Wazuh monitors Windows security events and file changes; a Python script queues and ranks alerts by priority.',
      'Grafana dashboard shows incident reports, device details and alert severity.',
    ],
    related: ['Security Monitoring', 'Alert Triage', 'Log Analysis', 'File Integrity Monitoring'],
  },
  {
    id: 'scripting',
    label: 'Scripting',
    shortLabel: ['SCRIPTING', '& DATA'],
    code: 'SCR',
    x: 240,
    y: 416,
    focus:
      'Python for alert-triage tooling, with SQL/MySQL and a foundation in C, C++, Java and JavaScript.',
    tools: ['Python', 'SQL/MySQL', 'JavaScript'],
    evidence: [
      'Built a Python alert prioritizer that queues and ranks Wazuh alerts before Gemini analysis.',
      'Programming foundation: C, C++, Java, HTML, CSS and JavaScript.',
    ],
    related: ['Python', 'SQL/MySQL', 'Automation'],
  },
  {
    id: 'linux',
    label: 'Linux',
    shortLabel: ['LINUX', '& CONTAINERS'],
    code: 'LNX',
    x: 150,
    y: 206,
    focus:
      'Kali and Ubuntu lab environments, with services running in Docker containers.',
    tools: ['Kali Linux', 'Ubuntu', 'Docker'],
    evidence: [
      'Used Nmap, Metasploit and Wireshark on Kali Linux to exploit and document lab machines.',
      'Ran the Wazuh server on Ubuntu and NetAlertX in Docker for local network visibility.',
    ],
    related: ['Kali Linux', 'Ubuntu', 'Docker'],
  },
] as const

export const skillLegend = {
  desktop:
    'Hover or focus a node to inspect the tools and lab evidence. Use Tab to move between nodes.',
  mobile: 'Each node below lists the tools and lab evidence in plain text.',
} as const
