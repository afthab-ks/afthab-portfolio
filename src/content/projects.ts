export interface Project {
  id: string
  number: string
  title: string
  subtitle: string
  summary: string
  stack: readonly string[]
  bullets: readonly string[]
  note?: string
}

export const projects: readonly Project[] = [
  {
    id: 'mini-soc',
    number: '01',
    title: 'Mini SOC',
    subtitle: 'AI-Assisted Security Monitoring Lab',
    summary:
      'A five-stage security monitoring pipeline that collects Windows events, prioritises alerts, adds AI explanations and surfaces the queue in a Grafana dashboard.',
    stack: ['Wazuh', 'Python', 'Gemini AI', 'Grafana', 'NetAlertX', 'Docker'],
    bullets: [
      '5-stage pipeline: Wazuh agent on Windows → Wazuh server on Ubuntu → Python alert prioritizer → Gemini AI analysis → Grafana dashboard.',
      'Wazuh monitors Windows security events and file changes; a Python script queues and ranks alerts by priority before sending them to Gemini for explanations and investigation steps.',
      'Grafana dashboard shows incident reports, device details and alert severity.',
      'NetAlertX in Docker detects devices on the local network.',
    ],
    note: 'Gemini does not decide an alert is malicious. The analyst keeps the final verdict.',
  },
  {
    id: 'parkease',
    number: '02',
    title: 'ParkEase',
    subtitle: 'Smart Parking and Vehicle Service Platform',
    summary:
      'A smart parking and vehicle service platform covering slot discovery, number-plate detection, automated fees, online payments and four-role access control.',
    stack: [
      'Python',
      'Django',
      'MySQL',
      'PostgreSQL',
      'OpenCV',
      'React Native / Flutter',
    ],
    bullets: [
      'GPS-based slot search.',
      'Number-plate detection using OpenCV.',
      'Automated fee calculation and online payments.',
      'Role-based access control for four roles: Admin, User, Parking Owner and Service Center.',
    ],
  },
] as const

export interface SampleAlert {
  id: string
  priority: 1 | 2 | 3 | 4
  severity: 'High' | 'Medium' | 'Low'
  title: string
  source: string
  rationale: string
}

/**
 * SIMULATED SAMPLE DATA.
 * These alerts demonstrate how a priority queue can be presented.
 * They are not live telemetry and do not describe a real incident.
 */
export const sampleAlerts: readonly SampleAlert[] = [
  {
    id: 'sample-01',
    priority: 1,
    severity: 'High',
    title: 'Encoded PowerShell command observed',
    source: 'Windows security event',
    rationale: 'Sample rule: encoded command execution warrants analyst review first.',
  },
  {
    id: 'sample-02',
    priority: 2,
    severity: 'High',
    title: 'Repeated failed sign-ins',
    source: 'Windows security event',
    rationale: 'Sample rule: a burst of authentication failures is queued for triage.',
  },
  {
    id: 'sample-03',
    priority: 3,
    severity: 'Medium',
    title: 'File integrity change in a system path',
    source: 'Wazuh file integrity monitoring',
    rationale: 'Sample rule: unexpected file changes are ranked after authentication events.',
  },
  {
    id: 'sample-04',
    priority: 4,
    severity: 'Low',
    title: 'New device detected on the local network',
    source: 'NetAlertX',
    rationale: 'Sample rule: new-device visibility is queued for context and analyst review.',
  },
] as const
