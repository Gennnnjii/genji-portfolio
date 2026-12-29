export type ProjectMediaItem = {
  id: string
  label: string
  description: string
  alt: string
  src: string | null
  plannedSource: string
  objectPosition?: 'top' | 'center'
}

export type ProjectContributionGroup = {
  title: string
  items: readonly string[]
}

export type ProjectWorkflowStep = {
  title: string
  description: string
}

export type ProjectSystemLayer = {
  title: string
  detail: string
}

export type FeaturedProjectData = {
  id: string
  name: string
  subtitle: string
  type: string
  role: string
  overview: string
  ownershipNote: string
  media: readonly ProjectMediaItem[]
  technologies: readonly string[]
  contributions: readonly ProjectContributionGroup[]
  workflow: readonly ProjectWorkflowStep[]
  integration: {
    summary: string
    layers: readonly ProjectSystemLayer[]
  }
  repository: {
    label: string
    note: string
  }
}

export const featuredProjects: readonly FeaturedProjectData[] = [
  {
    id: 'affordahomes',
    name: 'AFFORDAHOMES',
    subtitle: 'Property, Client, and Sales Management Platform for Fiesta Communities',
    type: 'Academic Capstone Project',
    role: 'Front-End Developer & System Integrator',
    overview:
      'A web-based real estate platform built around Fiesta Communities workflows, connecting homebuyers, property agents, and administrators in one system for property sales and client service.',
    ownershipNote:
      'Team-built capstone: I contributed selected frontend workflows, cross-role API integration, and runtime QA. The Nexia chatbot and Gemini-powered features belong to the wider team system.',
    media: [
      {
        id: 'public-property',
        label: 'Public Property',
        description: 'Property discovery and detail experience',
        alt: 'Public property browsing interface in AFFORDAHOMES',
        src: '/images/projects/affordahomes/public-property.png',
        plannedSource: '/images/projects/affordahomes/public-property.png',
        objectPosition: 'top',
      },
      {
        id: 'client-dashboard',
        label: 'Client Dashboard',
        description: 'Client requests and appointment visibility',
        alt: 'Client dashboard in AFFORDAHOMES',
        src: '/images/projects/affordahomes/client-dashboard.png',
        plannedSource: '/images/projects/affordahomes/client-dashboard.png',
        objectPosition: 'top',
      },
      {
        id: 'site-visit',
        label: 'Site Visit',
        description: 'Site-visit request workflow',
        alt: 'AFFORDAHOMES site-visit request interface',
        src: '/images/projects/affordahomes/site-visit.png',
        plannedSource: '/images/projects/affordahomes/site-visit.png',
        objectPosition: 'top',
      },
      {
        id: 'cas',
        label: 'CAS',
        description: 'Client Appointment Slip lifecycle',
        alt: 'AFFORDAHOMES Client Appointment Slip interface',
        src: '/images/projects/affordahomes/cas-slip.png',
        plannedSource: '/images/projects/affordahomes/cas-slip.png',
        objectPosition: 'center',
      },
      {
        id: 'agent-property',
        label: 'Agent Property',
        description: 'Property and gallery management',
        alt: 'Agent property management interface in AFFORDAHOMES',
        src: '/images/projects/affordahomes/agent-property.png',
        plannedSource: '/images/projects/affordahomes/agent-property.png',
        objectPosition: 'top',
      },
      {
        id: 'agent-dashboard',
        label: 'Agent Dashboard',
        description: 'Client, listing, reservation, and site-visit overview',
        alt: 'Agent dashboard interface in AFFORDAHOMES',
        src: '/images/projects/affordahomes/agent-dashboard.png',
        plannedSource: '/images/projects/affordahomes/agent-dashboard.png',
        objectPosition: 'top',
      },
      {
        id: 'admin-dashboard',
        label: 'Admin Dashboard',
        description: 'Administrative workflow overview',
        alt: 'AFFORDAHOMES administrator dashboard interface',
        src: '/images/projects/affordahomes/admin-dashboard.png',
        plannedSource: '/images/projects/affordahomes/admin-dashboard.png',
        objectPosition: 'top',
      },
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Router',
      'TanStack Query',
      'PHP',
      'Laravel',
      'REST APIs',
      'MariaDB / MySQL',
      'Git & GitHub',
    ],
    contributions: [
      {
        title: 'Property & Client Workflows',
        items: [
          'Agent property management with guarded deletion and galleries',
          'Client inquiry and site-visit request flows',
          'Appointments, history, and CAS handling',
        ],
      },
      {
        title: 'Cross-Role Integration',
        items: [
          'Agent appointment and CAS integration',
          'Admin appointments, agent management, and leaderboards',
          'Protected routes connected to REST APIs',
        ],
      },
      {
        title: 'Resilience & QA',
        items: [
          'Loading, error, empty, and success states',
          'TanStack Query caching and invalidation',
          'Runtime, regression, and API contract testing',
        ],
      },
    ],
    workflow: [
      {
        title: 'Inquiry',
        description: 'A client starts a request from a property.',
      },
      {
        title: 'Site Visit',
        description: 'Visit details move to agent handling.',
      },
      {
        title: 'Appointment',
        description: 'Status stays in sync across client and agent views.',
      },
      {
        title: 'CAS',
        description: 'Slip preview, printing, and signed-copy status close the loop.',
      },
    ],
    integration: {
      summary:
        'The core challenge was keeping one business state consistent — from typed frontend models through REST contracts to database-backed lifecycle rules.',
      layers: [
        {
          title: 'Frontend',
          detail: 'Typed models, protected routes, and query-driven updates.',
        },
        {
          title: 'REST API',
          detail: 'Route audits, request/response contracts, and validation.',
        },
        {
          title: 'Database',
          detail: 'Persisted state checked against appointment and CAS rules.',
        },
      ],
    },
    repository: {
      label: 'Private Academic Repository',
      note: 'Source code availability is subject to team permissions.',
    },
  },
]

export type SelectedProjectProminence = 'primary' | 'supporting'
export type SelectedProjectAccent = 'cyan' | 'blue'
export type SelectedProjectMediaComposition = 'standard' | 'portrait-showcase'

export type SelectedProjectMediaItem = {
  id: string
  label: string
  alt: string
  src: string
  width: number
  height: number
}

export type SelectedProjectData = {
  id: string
  title: string
  context: string
  description: string
  technologies: readonly string[]
  highlights: readonly string[]
  workflow: readonly string[]
  prominence: SelectedProjectProminence
  accent: SelectedProjectAccent
  media: {
    mark: string
    alt: string
    src: string | null
    plannedSource: string
    composition?: SelectedProjectMediaComposition
    items?: readonly SelectedProjectMediaItem[]
  }
  repositoryUrl: string | null
  demoUrl: string | null
}

export const selectedProjects: readonly SelectedProjectData[] = [
  {
    id: 'networking-security-lab',
    title: 'Enterprise Networking & Security Lab',
    context: 'Hands-On Enterprise Lab',
    description:
      'A multi-site enterprise network in Cisco Packet Tracer — headquarters, remote branches, a data center, DMZ, and an OT zone — with dynamic routing, segmentation, firewalls, and centralized logging.',
    technologies: [
      'Cisco Packet Tracer',
      'OSPF',
      'VLANs / 802.1Q',
      'Cisco ASA',
      'ISA-3000',
      'Extended ACLs',
      'DHCP',
      'SSHv2',
      'Port Security',
      'Syslog / SIEM',
    ],
    highlights: [
      'Configured multi-site OSPF routing over serial WAN links, with VLANs, 802.1Q subinterfaces, and DHCP at the branches',
      'Segmented the DMZ with a Cisco ASA and the OT zone with an ISA-3000, using Purdue Model zoning and extended ACLs',
      'Hardened devices with SSHv2, local authentication, and Port Security, then centralized syslog to a SIEM and validated policies end to end',
    ],
    workflow: ['Addressing', 'Routing', 'Hardening', 'Firewalls', 'Verification'],
    prominence: 'primary',
    accent: 'cyan',
    media: {
      mark: 'NET/LAB',
      alt: 'Cisco Packet Tracer enterprise network topology showing headquarters, remote branches, data center, ASA DMZ firewall, ISA-3000 OT firewall, SIEM, honeypot, historian, servers, switches, routers, and endpoints.',
      src: '/images/projects/networking/network-lab.png',
      plannedSource: '/images/projects/networking/network-lab.png',
    },
    repositoryUrl: null,
    demoUrl: null,
  },
  {
    id: 'campusfind',
    title: 'CampusFind — Campus Lost & Found App',
    context: 'Solo Academic Final Project',
    description:
      'A Flutter Android app for campus lost-and-found: authenticated reporting, real-time Firestore data, possible matches with AI-assisted explanations, and a Campus Security claiming workflow.',
    technologies: [
      'Flutter',
      'Dart',
      'Firebase Auth',
      'Cloud Firestore',
      'Provider',
      'Firestore Security Rules',
    ],
    highlights: [
      'Built authenticated Lost and Found reporting with Firebase Authentication and Cloud Firestore',
      'Kept data and UI in sync with Provider and real-time streams, plus search, filters, and rule-based matching',
      'Enforced owner and Campus Security Admin boundaries with Firestore Security Rules; built and tested a release APK',
    ],
    workflow: ['Register', 'Report', 'Browse', 'Match', 'Claim', 'Resolve'],
    prominence: 'primary',
    accent: 'blue',
    media: {
      mark: 'CF/APP',
      alt: 'CampusFind home screen with Lost and Found actions, search, and recent items',
      src: '/images/projects/campusfind/campusfind-home.png',
      plannedSource: '/images/projects/campusfind/campusfind-home.png',
      composition: 'portrait-showcase',
      items: [
        {
          id: 'campusfind-home',
          label: 'Home / Dashboard',
          alt: 'CampusFind home screen with Lost and Found actions, search, and recent items',
          src: '/images/projects/campusfind/campusfind-home.png',
          width: 488,
          height: 1082,
        },
        {
          id: 'campusfind-report-item',
          label: 'Lost Item Reporting',
          alt: 'CampusFind Lost Item reporting form',
          src: '/images/projects/campusfind/campusfind-report-item.png',
          width: 488,
          height: 1084,
        },
        {
          id: 'campusfind-item-details',
          label: 'Item Details / Lost Report',
          alt: 'CampusFind active Lost Item details screen with possible matches',
          src: '/images/projects/campusfind/campusfind-item-details.png',
          width: 488,
          height: 1081,
        },
        {
          id: 'campusfind-ai-match',
          label: 'AI Match Assistant',
          alt: 'CampusFind AI Match Assistant displaying a possible Lost and Found match',
          src: '/images/projects/campusfind/campusfind-ai-match.png',
          width: 389,
          height: 863,
        },
        {
          id: 'campusfind-admin-workflow',
          label: 'Campus Security Admin Workflow',
          alt: 'CampusFind Campus Security Admin workflow for claiming and returning a Found item',
          src: '/images/projects/campusfind/campusfind-admin-workflow.png',
          width: 386,
          height: 856,
        },
      ],
    },
    repositoryUrl: 'https://github.com/Gennnnjii/campusfind-lost-found',
    demoUrl: null,
  },
]
