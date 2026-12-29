export type SkillGroup = 'primary' | 'supporting'
export type SkillAccent = 'cyan' | 'blue'

export type SkillDomain = {
  id: string
  title: string
  symbol: string
  group: SkillGroup
  accent: SkillAccent
  description: string
  items: readonly string[]
  note?: string
}

export const skillDomains: readonly SkillDomain[] = [
  {
    id: 'networking',
    title: 'Networking',
    symbol: '//',
    group: 'primary',
    accent: 'cyan',
    description: 'Simulated and physical Cisco lab work — design, routing, and troubleshooting.',
    items: [
      'Cisco Packet Tracer',
      'Physical Cisco Routers & Switches',
      'IP Addressing & Subnetting',
      'VLSM',
      'OSI & TCP/IP Models',
      'OSPF Routing',
      'VLANs / 802.1Q',
      'DHCP',
      'Network Troubleshooting',
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    symbol: '[ ]',
    group: 'primary',
    accent: 'blue',
    description: 'Network security fundamentals, with a long-term interest in SOC and Blue Team work.',
    items: [
      'Access Control Lists (ACLs)',
      'SSH Configuration',
      'Port Security',
      'DHCP Snooping',
      'Cisco ASA',
      'Firewall & DMZ Segmentation',
      'Network Hardening',
      'Syslog / SIEM',
      'Virtual Machine Security Labs',
      'Authentication & Authorization Concepts',
    ],
    note: 'Academic and lab-based fundamentals — not professional SOC experience.',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    symbol: '</>',
    group: 'supporting',
    accent: 'cyan',
    description: 'Responsive, component-driven interfaces wired to real APIs.',
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'HTML & CSS',
      'Tailwind CSS',
      'Vite',
      'TanStack Query & Router',
      'Responsive Design',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    symbol: '{ }',
    group: 'supporting',
    accent: 'blue',
    description: 'Building and validating REST APIs across the request path.',
    items: [
      'PHP',
      'Laravel',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Backend Validation',
      'Postman',
      'API Contract Testing',
      'Frontend–Backend Debugging',
    ],
  },
  {
    id: 'database-mobile',
    title: 'Database & Mobile',
    symbol: '::',
    group: 'supporting',
    accent: 'cyan',
    description: 'Relational data, MongoDB, Firebase, and mobile coursework and projects.',
    items: [
      'MySQL / MariaDB',
      'MongoDB',
      'SQL & Normalization',
      'Firebase / Firestore',
      'Flutter',
      'Dart',
      'Android Studio',
      'Java',
      'Kotlin',
      'C++',
    ],
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    symbol: '+',
    group: 'supporting',
    accent: 'blue',
    description: 'Everyday tooling across coursework, labs, and team projects.',
    items: [
      'Linux',
      'Git & GitHub',
      'VS Code',
      'VirtualBox',
      'XAMPP',
      'Browser DevTools',
      'IIS',
      'FTP',
      'Remote Desktop Tools',
    ],
    note: 'Server and administration tools reflect academic or lab exposure.',
  },
]
