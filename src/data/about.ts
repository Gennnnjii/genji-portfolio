export type AboutFact = {
  label: string
  value: string
}

export type AboutExperience = {
  eyebrow: string
  role: string
  organization: string
  location: string
  period: string
  highlights: readonly string[]
}

export const aboutFacts: readonly AboutFact[] = [
  { label: 'Primary Focus', value: 'Network Engineering & Administration' },
  { label: 'Security Track', value: 'Cybersecurity & Network Security' },
  { label: 'Additional Skill', value: 'Full-Stack Web Development' },
  { label: 'Education', value: '4th-Year BSIT · National University – Clark' },
]

export const aboutExperience: AboutExperience = {
  eyebrow: 'Experience',
  role: 'IT Support Intern',
  organization: 'TaskUs',
  location: 'Clark, Pampanga',
  period: 'Nov 2026 – Jan 2027',
  highlights: [
    'Enterprise technical troubleshooting and live user/workstation issue resolution.',
    'Structured incident documentation and daily IT support operations during required OJT hours.',
  ],
}

export const aboutCopy = {
  summary:
    'Through hands-on labs and projects, I focus on how networks are designed, secured, and maintained — routing, segmentation, access control, and troubleshooting. Full-stack project work adds a practical view of the applications and APIs that run on that infrastructure.',
  philosophy:
    'I enjoy understanding how systems work together — from interfaces and APIs to databases, networks, and security controls.',
} as const
