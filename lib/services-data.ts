export type ServiceIconKey =
  | "file-check"
  | "user-plus"
  | "gauge"
  | "heart-handshake"
  | "network"
  | "briefcase-business"
  | "file-text"
  | "headset"

export interface ServicePillar {
  slug: string
  icon: ServiceIconKey
  title: string
  headline: string
  metaTitle: string
  metaDescription: string
  summary: string
  audience: string
  deliverables: string[]
  items: string[]
  keywords: string[]
}

export interface FlagshipSolution {
  slug: string
  name: string
  tagline: string
  body: string
  idealFor: string
  focusAreas: string[]
}

export interface ApproachStep {
  n: string
  title: string
  body: string
}

export interface FaqItem {
  question: string
  answer: string
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "hr-foundation",
    icon: "file-check",
    title: "HR Foundation",
    headline: "HR Foundation, Audits, Policies & Compliance in Kenya",
    metaTitle: "HR Audits, Policies & Setup in Kenya",
    metaDescription:
      "Establish compliant HR foundations in Nairobi and Kenya with HR audits, HR setup, policies, employee handbooks, documentation, and HR systems.",
    summary:
      "Move from informal practices to clear, compliant HR structures, documentation, and policies built for startups and growing SMEs.",
    audience: "Startups, small businesses, and growing SMEs setting up or formalizing their HR function.",
    deliverables: [
      "Comprehensive HR audit identifying gaps, compliance risks, and priority actions",
      "Structured HR setup, standard operating processes, and employee documentation",
      "Tailored HR policies and a practical employee handbook suited to your business",
      "Ongoing HR compliance support aligned with Kenyan workplace expectations",
    ],
    items: [
      "HR audits",
      "HR setup",
      "HR policies",
      "Employee handbook",
      "HR documentation",
      "HR systems & processes",
      "HR compliance support",
    ],
    keywords: [
      "HR audit Kenya",
      "HR setup Nairobi",
      "HR policies Kenya",
      "employee handbook Kenya",
      "HR compliance support Nairobi",
    ],
  },
  {
    slug: "talent-recruitment",
    icon: "user-plus",
    title: "Talent & Recruitment",
    headline: "Recruitment, Sourcing & Onboarding for SMEs in Nairobi, Kenya",
    metaTitle: "SME Recruitment & Onboarding in Kenya",
    metaDescription:
      "Attract, screen, interview, select, and onboard the right talent for your startup or SME in Nairobi, Kenya with practical talent strategy.",
    summary:
      "Attract, evaluate, and onboard the right people into clearly defined roles so your team grows with intention rather than urgency.",
    audience: "Founders and business leaders hiring key roles or scaling teams without an internal recruitment desk.",
    deliverables: [
      "End-to-end candidate sourcing, screening, structured interviewing, and selection",
      "Role clarity and practical talent strategy aligned with business stages",
      "Structured onboarding workflows that help new hires become productive faster",
    ],
    items: [
      "Recruitment",
      "Candidate sourcing",
      "Screening",
      "Interviewing",
      "Selection",
      "Onboarding",
      "Talent strategy",
    ],
    keywords: [
      "SME recruitment Nairobi",
      "talent acquisition Kenya",
      "candidate screening Kenya",
      "employee onboarding systems Kenya",
    ],
  },
  {
    slug: "performance-management",
    icon: "gauge",
    title: "Performance",
    headline: "Performance Management, KPIs, KRAs & Appraisals in Kenya",
    metaTitle: "KPIs, KRAs & Performance Systems Kenya",
    metaDescription:
      "Set clear expectations with practical KPIs, KRAs, performance appraisals, improvement plans, and coaching for growing businesses in Kenya.",
    summary:
      "Replace unclear expectations with practical KPIs, KRAs, appraisal cycles, and coaching that connect daily work to business goals.",
    audience: "Growing SMEs and managers seeking accountability, fair evaluations, and consistent team performance.",
    deliverables: [
      "Clear KPIs and KRAs aligned to each role and organizational priority",
      "Structured performance management and appraisal frameworks",
      "Targeted performance improvement support and management coaching",
    ],
    items: [
      "KPIs and KRAs",
      "Performance management",
      "Appraisals",
      "Performance improvement",
      "Performance coaching",
    ],
    keywords: [
      "KPIs and KRAs Kenya",
      "performance management systems Nairobi",
      "employee appraisals Kenya",
      "performance coaching SME",
    ],
  },
  {
    slug: "people-experience",
    icon: "heart-handshake",
    title: "People Experience",
    headline: "Employee Engagement, Relations & Workplace Culture in Kenya",
    metaTitle: "Employee Engagement & Culture in Kenya",
    metaDescription:
      "Strengthen employee engagement, workplace culture, internal communication, conflict management, and staff retention with IMARIVA in Nairobi, Kenya.",
    summary:
      "Build healthy, productive workplaces through structured employee relations, clear communication, conflict resolution, and retention practices.",
    audience: "Organizations aiming to reduce turnover, resolve workplace friction, and strengthen team culture.",
    deliverables: [
      "Practical employee engagement and retention initiatives",
      "Structured employee relations and fair conflict management support",
      "Clear employee communication rhythms and intentional workplace culture practices",
    ],
    items: [
      "Employee engagement",
      "Employee relations",
      "Workplace culture",
      "Conflict management",
      "Employee communication",
      "Retention",
    ],
    keywords: [
      "employee engagement Kenya",
      "employee relations Nairobi",
      "workplace culture consulting Kenya",
      "staff retention SME",
    ],
  },
  {
    slug: "organizational-development",
    icon: "network",
    title: "Organization",
    headline: "Organizational Structure, Workforce Planning & Development in Kenya",
    metaTitle: "Organizational Development in Kenya",
    metaDescription:
      "Design scalable organizational structures, workforce plans, job evaluations, competency frameworks, and succession plans in Nairobi, Kenya.",
    summary:
      "Transition from founder-dependent operations to an organization-driven structure built for scale, clarity, and continuity.",
    audience: "Growing SMEs experiencing increased staffing, restructuring, or organizational complexity.",
    deliverables: [
      "Clear organizational structure, reporting lines, and job evaluation",
      "Workforce planning and competency frameworks matched to growth stages",
      "Succession planning and organizational development programs",
    ],
    items: [
      "Organizational structure",
      "Workforce planning",
      "Job evaluation",
      "Competency frameworks",
      "Succession planning",
      "Organizational development",
    ],
    keywords: [
      "organizational development Kenya",
      "organizational structure design Nairobi",
      "workforce planning Kenya",
      "competency frameworks SME",
    ],
  },
  {
    slug: "business-advisory",
    icon: "briefcase-business",
    title: "Business Advisory",
    headline: "Business Plans, Proposals & Growth Strategy Advisory in Kenya",
    metaTitle: "Business Plans & SME Advisory in Kenya",
    metaDescription:
      "Practical business plans, business proposals, business setup guidance, growth strategy, and management advisory in Nairobi, Kenya.",
    summary:
      "Practical business advisory helping founders and management sharpen planning, documentation, setup, and sustainable growth strategy.",
    audience: "Startups, entrepreneurs, and SME leadership teams planning launch, expansion, or operational improvement.",
    deliverables: [
      "Structured, decision-ready business plans and business proposals",
      "Practical business setup guidance for early-stage ventures",
      "Growth strategy and ongoing management advisory grounded in operational reality",
    ],
    items: [
      "Business plans",
      "Business proposals",
      "Business setup guidance",
      "Growth strategy",
      "Management advisory",
    ],
    keywords: [
      "business plan writing Kenya",
      "business advisory Nairobi",
      "business proposals Kenya",
      "SME growth strategy Kenya",
    ],
  },
  {
    slug: "career-documents",
    icon: "file-text",
    title: "Career Documents",
    headline: "ATS-Friendly CV Revamp, Cover Letters & LinkedIn Optimization in Kenya",
    metaTitle: "ATS CV Revamp & LinkedIn Help in Kenya",
    metaDescription:
      "Stand out in the Kenyan and global job market with ATS-friendly CV revamp, tailored cover letters, and LinkedIn profile optimization by IMARIVA.",
    summary:
      "Professionally crafted, ATS-friendly career documents designed to clearly communicate your experience, value, and readiness for your next role.",
    audience: "Professionals, graduates, and executives positioning themselves for new career opportunities.",
    deliverables: [
      "ATS-friendly, professionally structured and keyword-aligned CV revamp",
      "Targeted cover letters tailored to your role and industry",
      "LinkedIn profile optimization for stronger recruiter and network visibility",
    ],
    items: [
      "CV revamp, ATS-friendly and professionally optimized",
      "Cover letters",
      "LinkedIn profile optimization",
    ],
    keywords: [
      "CV revamp Kenya",
      "ATS CV writing Nairobi",
      "LinkedIn profile optimization Kenya",
      "professional cover letter Kenya",
    ],
  },
  {
    slug: "outsourced-hr-partner",
    icon: "headset",
    title: "HR Partner",
    headline: "Outsourced HR & Monthly HR Advisory for SMEs in Kenya",
    metaTitle: "Outsourced HR & Monthly Advisory Kenya",
    metaDescription:
      "Your dedicated HR team without full-time overhead. Monthly outsourced HR, recruitment, employee relations, performance support, and HR reporting in Kenya.",
    summary:
      "Ongoing outsourced HR and monthly advisory giving startups and SMEs senior people support without the overhead of a full internal HR department.",
    audience: "Startups and growing SMEs that need reliable, ongoing HR execution and management advisory.",
    deliverables: [
      "Dedicated outsourced HR and monthly HR advisory retainer",
      "Ongoing recruitment, employee relations, and performance support",
      "Regular HR reporting and practical management advisory",
    ],
    items: [
      "Outsourced HR",
      "Monthly HR advisory",
      "Recruitment support",
      "Employee relations",
      "Performance support",
      "Management advisory",
      "HR reporting",
    ],
    keywords: [
      "outsourced HR Kenya",
      "monthly HR advisory Nairobi",
      "fractional HR partner Kenya",
      "HR outsourcing for SMEs",
    ],
  },
]

export const APPROACH_STEPS: ApproachStep[] = [
  { n: "01", title: "Discover", body: "We understand your business, people, culture, challenges and objectives." },
  { n: "02", title: "Diagnose", body: "We identify gaps, risks, opportunities and priorities." },
  { n: "03", title: "Design", body: "We develop practical solutions suited to your business." },
  { n: "04", title: "Implement", body: "We help put the agreed systems into practice." },
  { n: "05", title: "Develop", body: "We continuously improve the systems as your organization grows." },
]

export const FLAGSHIP_SOLUTIONS: FlagshipSolution[] = [
  {
    slug: "hr-health-check",
    name: "IMARIVA HR Health Check\u2122",
    tagline: "Know where your HR stands.",
    body: "A diagnostic assessment identifying HR gaps, risks and priorities.",
    idealFor: "Businesses unsure where their biggest people or compliance gaps lie before investing in broader systems.",
    focusAreas: [
      "Review of existing HR documentation, contracts, and policies",
      "Identification of compliance risks and operational bottlenecks",
      "Clear prioritized roadmap for building stronger people systems",
    ],
  },
  {
    slug: "imariva-start",
    name: "IMARIVA Start",
    tagline: "Build the Foundation.",
    body: "For startups and small businesses establishing professional HR systems.",
    idealFor: "Startups and small businesses hiring their first employees or formalizing informal practices.",
    focusAreas: [
      "Core HR setup, documentation, and foundational policies",
      "Employee handbook and clear role definitions",
      "Practical onboarding and hiring essentials",
    ],
  },
  {
    slug: "imariva-grow",
    name: "IMARIVA Grow",
    tagline: "Build the Team. Build the Systems.",
    body: "For growing SMEs strengthening their people and organizational systems.",
    idealFor: "Expanding SMEs managing larger teams and moving from reactive to structured people management.",
    focusAreas: [
      "Talent sourcing, structured recruitment, and onboarding",
      "KPIs, KRAs, and performance management cycles",
      "Employee engagement, communication, and retention practices",
    ],
  },
  {
    slug: "imariva-scale",
    name: "IMARIVA Scale",
    tagline: "Prepare for Sustainable Growth.",
    body: "For businesses preparing for expansion, restructuring or professionalization.",
    idealFor: "Established SMEs transitioning from founder-dependent operations to an organization-driven structure.",
    focusAreas: [
      "Organizational structure, job evaluation, and workforce planning",
      "Competency frameworks and succession planning",
      "Growth strategy and executive management advisory",
    ],
  },
  {
    slug: "imariva-hr-partner",
    name: "IMARIVA HR Partner",
    tagline: "Your HR team, without the full-time overhead.",
    body: "Ongoing outsourced HR and advisory support.",
    idealFor: "Founders and business leaders who want reliable, continuous HR execution without hiring a full internal HR department.",
    focusAreas: [
      "Monthly HR advisory and day-to-day people support",
      "Ongoing recruitment, employee relations, and performance support",
      "Structured HR reporting and leadership guidance",
    ],
  },
]

export const FAQS: FaqItem[] = [
  {
    question: "Who does IMARIVA work with?",
    answer:
      "IMARIVA supports startups, small businesses, growing SMEs, founders, and entrepreneurs in Nairobi and across Kenya who want structured HR and business systems without the overhead of a full internal HR department. We also support individual professionals with ATS-friendly CV revamps, cover letters, and LinkedIn profile optimization.",
  },
  {
    question: "What services does IMARIVA provide?",
    answer:
      "Our services span eight core areas: HR Foundation (audits, policies, handbooks, compliance), Talent & Recruitment, Performance Management (KPIs, KRAs, appraisals), People Experience, Organizational Development, Business Advisory (business plans, proposals, growth strategy), Career Documents (CV revamp, cover letters, LinkedIn), and ongoing Outsourced HR Partner retainers.",
  },
  {
    question: "How does your engagement process work?",
    answer:
      "We follow a structured five-step approach: Discover (understanding your business and culture), Diagnose (identifying gaps, risks, and priorities), Design (creating practical solutions), Implement (putting agreed systems into practice), and Develop (continuously improving systems as your organization grows).",
  },
  {
    question: "Which flagship solution should we start with?",
    answer:
      "If you are not sure where to begin, start with the IMARIVA HR Health Check\u2122—a diagnostic assessment that identifies HR gaps, risks, and priorities so we can recommend whether IMARIVA Start, Grow, Scale, or HR Partner fits your current stage best.",
  },
  {
    question: "Where is IMARIVA located and what are your operating hours?",
    answer:
      "IMARIVA is based in Nairobi, Kenya. We operate Monday to Friday from 8:00 AM to 5:00 PM and Saturday from 8:00 AM to 1:00 PM. You can reach us by phone (+254 791 052 314, +254 714 861 084, or +254 704 672 777), WhatsApp (+254 714 861 084 or +254 704 672 777), or email at imarivaofficial@gmail.com.",
  },
]

export function getServiceBySlug(slug: string): ServicePillar | undefined {
  return SERVICE_PILLARS.find((service) => service.slug === slug)
}
