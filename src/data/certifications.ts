export type CredentialAccent = 'cyan' | 'blue'
export type CredentialSection = 'core' | 'cisco'

export type Certification = {
  id: string
  title: string
  issuer: string
  category: string
  section: CredentialSection
  issued?: string
  expires?: string
  score?: string
  credentialId?: string
  mark: string
  accent: CredentialAccent
  badgeAlt: string
  badgeSrc: string | null
  plannedBadgeSource: string | null
  certificateUrl: string | null
  verificationUrl: string | null
}

export const certifications: readonly Certification[] = [
  {
    id: 'it-specialist-networking',
    title: 'IT Specialist – Networking',
    issuer: 'Certiport / Pearson VUE',
    category: 'Networking Certification',
    section: 'core',
    issued: 'Oct 15, 2025',
    expires: 'Oct 15, 2030',
    mark: 'ITS',
    accent: 'blue',
    badgeAlt: 'IT Specialist – Networking badge',
    badgeSrc: '/images/certifications/it-specialist-networking.png',
    plannedBadgeSource: '/images/certifications/it-specialist-networking.png',
    certificateUrl: '/certifications/IT%20SPECIALIST%20-%20NETWORKING.pdf',
    verificationUrl: null,
  },
  {
    id: 'comptia-itf-plus',
    title: 'CompTIA IT Fundamentals+ (ITF+) Certification',
    issuer: 'CompTIA',
    category: 'IT Fundamentals',
    section: 'core',
    issued: 'Jul 2024',
    mark: 'ITF+',
    accent: 'cyan',
    badgeAlt: 'CompTIA IT Fundamentals+ (ITF+) Certification badge',
    badgeSrc: '/images/certifications/comptia-itf-plus.png',
    plannedBadgeSource: '/images/certifications/comptia-itf-plus.png',
    certificateUrl:
      '/certifications/CompTIA%20IT%20Fundamentals%20(ITF+)%20Certification%20certificate.pdf',
    verificationUrl: null,
  },
  {
    id: 'topcit-level-4',
    title: 'TOPCIT – Test of Practical Competency in ICT (Level 4)',
    issuer: 'Institute for Information & Communications Technology Promotion (IITP)',
    category: 'ICT Competency Assessment',
    section: 'core',
    issued: 'Sep 2026',
    score: '675 / 1000',
    credentialId: 'TL2603001155',
    mark: 'TOPCIT',
    accent: 'cyan',
    badgeAlt: 'TOPCIT official logo',
    badgeSrc: '/images/certifications/topcit.svg',
    plannedBadgeSource: '/images/certifications/topcit.svg',
    certificateUrl: '/certifications/topcit-level-4-kevin-tolentino.pdf',
    verificationUrl: null,
  },
  {
    id: 'cisco-networking-devices',
    title: 'Cisco Networking Devices and Initial Configuration',
    issuer: 'Cisco',
    category: 'Networking',
    section: 'cisco',
    issued: 'Jul 2026',
    mark: 'CFG',
    accent: 'cyan',
    badgeAlt: 'Cisco Networking Devices and Initial Configuration badge',
    badgeSrc: '/images/certifications/cisco-networking-devices.png',
    plannedBadgeSource: '/images/certifications/cisco-networking-devices.png',
    certificateUrl: '/certifications/cisco-networking-devices-initial-configuration.pdf',
    verificationUrl: null,
  },
  {
    id: 'cisco-network-technician',
    title: 'Cisco Network Technician Career Path',
    issuer: 'Cisco',
    category: 'Networking / Career Path',
    section: 'cisco',
    issued: 'Jul 2026',
    mark: 'PATH',
    accent: 'blue',
    badgeAlt: 'Cisco Network Technician Career Path badge',
    badgeSrc: '/images/certifications/cisco-network-technician.png',
    plannedBadgeSource: '/images/certifications/cisco-network-technician.png',
    certificateUrl: '/certifications/cisco-network-technician-career-path.pdf',
    verificationUrl: null,
  },
  {
    id: 'cisco-network-addressing',
    title: 'Cisco Network Addressing and Basic Troubleshooting',
    issuer: 'Cisco',
    category: 'Networking',
    section: 'cisco',
    issued: 'Jul 2026',
    mark: 'ADDR',
    accent: 'cyan',
    badgeAlt: 'Cisco Network Addressing and Basic Troubleshooting badge',
    badgeSrc: '/images/certifications/cisco-network-addressing.png',
    plannedBadgeSource: '/images/certifications/cisco-network-addressing.png',
    certificateUrl: '/certifications/cisco-network-addressing-basic-troubleshooting.pdf',
    verificationUrl: null,
  },
  {
    id: 'cisco-network-support-security',
    title: 'Cisco Network Support and Security',
    issuer: 'Cisco',
    category: 'Networking / Security',
    section: 'cisco',
    issued: 'Jul 2026',
    mark: 'SEC',
    accent: 'blue',
    badgeAlt: 'Cisco Network Support and Security badge',
    badgeSrc: '/images/certifications/cisco-network-support-security.png',
    plannedBadgeSource: '/images/certifications/cisco-network-support-security.png',
    certificateUrl: '/certifications/cisco-network-support-security.pdf',
    verificationUrl: null,
  },
  {
    id: 'cisco-networking-basics',
    title: 'Cisco Networking Basics',
    issuer: 'Cisco',
    category: 'Networking Fundamentals',
    section: 'cisco',
    issued: 'Jul 2026',
    mark: 'NET',
    accent: 'cyan',
    badgeAlt: 'Cisco Networking Basics badge',
    badgeSrc: '/images/certifications/cisco-networking-basics.png',
    plannedBadgeSource: '/images/certifications/cisco-networking-basics.png',
    certificateUrl: '/certifications/cisco-networking-basics.pdf',
    verificationUrl: null,
  },
]
