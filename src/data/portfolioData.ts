import {
  WorkflowStep,
  BuildService,
  ProjectItem,
  ExperienceItem,
  SkillCategory,
  NavItem,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Nisha Katre',
  role: 'AI Automation Consultant & Founder',
  eyebrow: 'AI AUTOMATION FOR RECRUITMENT & STAFFING',
  headline: 'Turn Recruitment Operations Into an AI-Powered System.',
  subheadline:
    'I help recruitment and staffing companies eliminate repetitive work, speed up hiring, and increase placements using AI automation.',
  ticker: 'AI Automation • CRM • ATS • AI Agents • WhatsApp Automation',
  email: 'katrenisha00@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nisha-katre-769511149/',
  aboutHeading: 'Building Systems, Not Just Automations.',
  aboutIntro:
    'Nisha works with recruitment and staffing businesses to automate repetitive processes, accelerate candidate movement, lower operational friction, and place qualified talent faster.',
  aboutPhilosophy:
    'The focus is strictly on practical, production-ready AI architectures rather than chasing hype or adding AI for the sake of AI. Every automation must directly protect recruiter hours or drive placement speed.',
};

export const NAV_ITEMS: NavItem[] = [
  { name: 'About', href: '#about' },
  { name: 'What I Build', href: '#what-i-build' },
  { name: 'Workflow', href: '#workflow' },
  { name: 'Why AI', href: '#why-ai' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export const HOW_I_THINK_STEPS = [
  {
    number: '01',
    title: 'Understand the bottleneck',
    description:
      'Audit recruiter daily routines, identifying where manual friction delays candidate turnaround or slips follow-ups.',
  },
  {
    number: '02',
    title: 'Design the workflow',
    description:
      'Map human-in-the-loop triggers, data schemas, ATS/CRM sync points, and automated decision logic.',
  },
  {
    number: '03',
    title: 'Automate repetitive work',
    description:
      'Deploy intelligent agents, webhook automations, resume parsing, and multi-channel messaging pipelines.',
  },
  {
    number: '04',
    title: 'Measure the outcome',
    description:
      'Track hours saved per recruiter, pipeline velocity, candidate response rates, and placement time-to-close.',
  },
];

export const WHAT_I_BUILD_CARDS: BuildService[] = [
  {
    id: 'ai-recruiter',
    title: 'AI Recruiter',
    tagline: 'Autonomous Agent Workflows',
    description:
      'Automate sourcing, screening, shortlisting and recruiter follow-ups with intelligent decision-making.',
    iconName: 'Bot',
    features: [
      'Multi-channel candidate sourcing sync',
      'Context-aware qualification scoring',
      'Automated status notifications & nudges',
      'Human-in-the-loop approval handoffs',
    ],
    sampleWorkflow: 'Sourcing Query → AI Evaluation → Shortlist Scorecard → Recruiter Review',
  },
  {
    id: 'ats-crm',
    title: 'ATS + CRM',
    tagline: 'Unified Pipeline Architecture',
    description:
      'Centralize candidates, requirements, recruiters, clients and recruitment workflows in real time.',
    iconName: 'Database',
    features: [
      'Bi-directional candidate & client sync',
      'Real-time stage triggers & webhooks',
      'Structured requirement repository',
      'Deduplication & profile enrichments',
    ],
    sampleWorkflow: 'Client Job Order → Auto-populate ATS → Match Candidate Pool → Dispatch Brief',
  },
  {
    id: 'resume-screening',
    title: 'Resume Screening',
    tagline: 'Semantic Profile Analysis',
    description:
      'Automatically extract candidate information and match profiles against job requirements with precision.',
    iconName: 'FileSearch',
    features: [
      'Structured JSON entity parsing from PDFs',
      'Hard & soft skills alignment scoring',
      'Experience gap & overlap detection',
      'Summarized recruiter preview dossiers',
    ],
    sampleWorkflow: 'Incoming PDF → LLM Field Parser → Weighted Match Index → Ranked Candidate List',
  },
  {
    id: 'whatsapp-automation',
    title: 'WhatsApp Automation',
    tagline: 'Instant Mobile Engagement',
    description:
      'Automate candidate communication, follow-ups, reminders and status updates directly on WhatsApp.',
    iconName: 'MessageSquare',
    features: [
      'Pre-screening qualification bots',
      'Automated interview timing confirmations',
      'Document submission follow-up nudges',
      'Live recruiter handover when requested',
    ],
    sampleWorkflow: 'Shortlisted State → WhatsApp Intro Sent → Instant Q&A → Slot Confirmation',
  },
  {
    id: 'ai-voice-agents',
    title: 'AI Voice Agents',
    tagline: 'Conversational Pre-Screening',
    description:
      'Use AI voice agents for candidate screening, qualification and recruitment communication.',
    iconName: 'Mic',
    features: [
      'Natural conversational phone check-ins',
      'Salary expectation & availability checks',
      'Automated audio transcripts & summaries',
      'Immediate calendar slot offering',
    ],
    sampleWorkflow: 'New Application → 2-Min Qualification Call → Transcript to ATS → Flag Top 10%',
  },
  {
    id: 'recruitment-dashboards',
    title: 'Recruitment Dashboards',
    tagline: 'Operational Intelligence',
    description:
      'Give recruitment teams visibility into pipeline, productivity, turnaround time and placements.',
    iconName: 'BarChart3',
    features: [
      'Live stage velocity & bottleneck alerts',
      'Recruiter productivity metrics',
      'Client placement turnaround trackers',
      'Channel source yield breakdowns',
    ],
    sampleWorkflow: 'Pipeline Events → Data Aggregation → Live Team HUD → Weekly Velocity Reports',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'step-1',
    stepNumber: '01',
    title: 'Client Requirement',
    shortDesc: 'Structured intake of role expectations, non-negotiables & hiring timeline.',
    fullDesc:
      'The process begins by capturing unstructured job notes, intake forms, or hiring manager recordings and organizing them into clean, structured requirement schemas.',
    input: 'Client Brief / Unstructured JD / Intake Call Notes',
    output: 'Structured Role Matrix with mandatory skills, compensation & milestones',
    tooling: ['Intake Webhook', 'Data Normalization', 'CRM Sync'],
    metrics: 'Standardizes intake format across 100% of open requisitions',
    iconName: 'FileText',
  },
  {
    id: 'step-2',
    stepNumber: '02',
    title: 'AI-Powered JD Optimization',
    shortDesc: 'Refine and benchmark job descriptions for maximum candidate relevance.',
    fullDesc:
      'LLM prompts rewrite and optimize the JD for clear competencies, benchmarked market terminology, attractive responsibilities, and clear role parameters without fluff.',
    input: 'Raw Requirement Matrix',
    output: 'Polished, search-optimized Job Description & Sourcing Criteria',
    tooling: ['LLMs', 'Prompt Engineering', 'Market Benchmark DB'],
    metrics: 'Eliminates ambiguous phrasing, boosting targeted applicant match rate',
    iconName: 'Sparkles',
  },
  {
    id: 'step-3',
    stepNumber: '03',
    title: 'Candidate Sourcing',
    shortDesc: 'Automated querying and profile aggregation across internal & external channels.',
    fullDesc:
      'Automated pipelines trigger boolean and semantic queries across internal talent pools, ATS databases, and sourcing channels to surface matching candidates.',
    input: 'Optimized Sourcing Criteria & Boolean Strings',
    output: 'Raw Candidate Pool (Profiles & Contact Details)',
    tooling: ['n8n Workflows', 'API Connectors', 'ATS Pool Search'],
    metrics: 'Surfaces previous high-intent candidates in seconds',
    iconName: 'Users',
  },
  {
    id: 'step-4',
    stepNumber: '04',
    title: 'Resume Parsing',
    shortDesc: 'Instant structural extraction of skills, work history, and certifications.',
    fullDesc:
      'Multi-format resume files (PDF, Word, scans) are converted into clean structured JSON data, extracting key attributes, tenure, tech stacks, and educational background.',
    input: 'Unstructured Resume Files (PDF / DOCX)',
    output: 'Standardized Candidate Schema with verified data points',
    tooling: ['Document Parsers', 'Entity Extractors', 'n8n'],
    metrics: 'Zero manual resume data entry for recruitment teams',
    iconName: 'FileSearch',
  },
  {
    id: 'step-5',
    stepNumber: '05',
    title: 'AI Screening & Matching',
    shortDesc: 'Configurable semantic matching against mandatory & preferred criteria.',
    fullDesc:
      'Candidate resumes are analyzed against the job requirements and ranked using configurable matching criteria, checking core competencies, domain alignment, and seniority.',
    input: 'Candidate Schema + Role Matrix',
    output: 'Match Score Breakdown with strengths, gaps & fit assessment',
    tooling: ['Semantic Embedding / LLM Matching', 'Weighted Scoring Rules'],
    metrics: 'Screens 100+ profiles in minutes with unbiased rubrics',
    iconName: 'CheckCircle2',
  },
  {
    id: 'step-6',
    stepNumber: '06',
    title: 'Candidate Ranking',
    shortDesc: 'Automated categorization into Tier 1, Tier 2, and backup talent pools.',
    fullDesc:
      'The system generates an organized leaderboard for recruiter review, prioritizing high-probability candidates and generating a 3-bullet recruiter dossier for quick decision making.',
    input: 'Evaluated Candidate Profiles',
    output: 'Ranked Candidate Leaderboard + Quick Recruiter Briefs',
    tooling: ['Automated Prioritization Engine', 'Airtable / ATS Views'],
    metrics: 'Cuts manual shortlisting time from hours to minutes',
    iconName: 'ListOrdered',
  },
  {
    id: 'step-7',
    stepNumber: '07',
    title: 'Automated Outreach',
    shortDesc: 'Multi-channel personalized outreach across WhatsApp, Email & SMS.',
    fullDesc:
      'Top-ranked candidates receive contextual, hyper-personalized outreach messages referencing their specific background, offering immediate scheduling links or WhatsApp interactions.',
    input: 'Top Ranked Candidates + Custom Campaign Templates',
    output: 'Active Candidate Conversations & Interest Confirmations',
    tooling: ['WhatsApp Business API', 'Email Automations', 'n8n'],
    metrics: 'Dramatically improves response rates via multi-touch follow-ups',
    iconName: 'Send',
  },
  {
    id: 'step-8',
    stepNumber: '08',
    title: 'Interview Scheduling',
    shortDesc: 'Zero-friction calendar coordination, automated reminders & prep briefs.',
    fullDesc:
      'Candidates select available slots matching recruiter and hiring manager calendars. The system dispatches calendar invites, SMS/WhatsApp reminders, and prep kits automatically.',
    input: 'Candidate Availability + Recruiter Calendar Links',
    output: 'Confirmed Calendar Event + Automated Reminder Schedule',
    tooling: ['Calendar APIs', 'WhatsApp Reminders', 'Prep Brief Dispatcher'],
    metrics: 'Drastically reduces interview no-show rates',
    iconName: 'CalendarCheck',
  },
  {
    id: 'step-9',
    stepNumber: '09',
    title: 'Placement',
    shortDesc: 'Offer tracking, onboarding trigger handoff & placement reporting.',
    fullDesc:
      'Final milestone closes the loop: updates client records, logs placement metrics, triggers client feedback surveys, and updates the agency performance dashboard.',
    input: 'Signed Offer Details & Placement Confirmation',
    output: 'Updated Pipeline Stats, Client Invoice Trigger & Audit Log',
    tooling: ['CRM Auto-Archiving', 'Placement Metrics HUD', 'Notification Webhooks'],
    metrics: 'Complete visibility on placement cycle time and team yield',
    iconName: 'Trophy',
  },
];

export const WHY_AUTOMATION_CARDS = [
  {
    title: 'Less Repetitive Work',
    tag: 'Efficiency',
    desc: 'Eliminate hours spent manually scanning resumes, copying contact info, updating spreadsheets, and typing manual follow-up messages.',
    points: [
      'Eliminate copy-pasting candidate data between tools',
      'Automate repetitive candidate status follow-ups',
      'Free recruiters to focus 100% on high-value human relationships',
    ],
  },
  {
    title: 'Faster Candidate Movement',
    tag: 'Velocity',
    desc: 'Top talent gets snapped up in days. Automated outreach, instant pre-screening, and one-click scheduling ensure you reach candidates first.',
    points: [
      'Engage candidates within minutes of resume submission',
      'Instant qualification via WhatsApp and smart screening',
      'Eliminate the multi-day email scheduling back-and-forth',
    ],
  },
  {
    title: 'More Recruiter Capacity',
    tag: 'Scalability',
    desc: 'Scale the volume of roles your staffing agency manages without linearly increasing recruiter headcount or burning out your team.',
    points: [
      'Handle 3x open requisitions with existing team size',
      'Standardize screening quality across every recruiter',
      'Centralize candidate memory so no profile gets lost',
    ],
  },
];

export const COMPARISON_DATA = {
  before: [
    'Manual sourcing across disconnected tabs',
    'Manual resume-by-resume keyword screening',
    'Manual follow-ups that get forgotten during busy weeks',
    'Scattered candidate data in inboxes and spreadsheets',
    'Slow, fragmented manual pipeline reporting',
  ],
  after: [
    'Automated sourcing workflows across unified pools',
    'AI-assisted screening with structured match scorecards',
    'Automated multi-channel follow-ups on WhatsApp & email',
    'Centralized recruitment data in structured CRM & ATS',
    'Real-time operational dashboards with turnaround metrics',
  ],
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'project-1',
    title: 'AI Recruitment Operations System',
    badge: 'Automation System',
    badgeColor: 'emerald',
    description:
      'An end-to-end recruitment automation workflow covering job requirements, JD optimization, resume parsing, candidate matching, ranking and personalized outreach.',
    problemSolved:
      'Connects disparate recruitment tools into an autonomous data highway, eliminating manual data re-entry and shaving days off time-to-hire.',
    techTags: ['n8n', 'AI', 'Airtable', 'Google Workspace', 'LLMs'],
    architectureSummary: [
      'Intake Webhook triggers automated JD enhancement',
      'Document parsing extracts structured candidate metadata',
      'LLM scoring compares profile against role requirements',
      'Personalized multi-channel outreach triggered automatically',
    ],
    impactFocus: 'End-to-End Recruitment Pipeline Orchestration',
  },
  {
    id: 'project-2',
    title: 'AI Recruiter',
    badge: 'Concept',
    badgeColor: 'sky',
    description:
      'An AI-assisted recruitment workflow designed to reduce the manual effort involved in sourcing, screening and candidate follow-up.',
    problemSolved:
      'Acts as an autonomous co-pilot for busy recruiters, handling early-stage qualifications and surfacing the top 10% best-fit candidates.',
    techTags: ['AI Agents', 'n8n', 'Automation', 'APIs'],
    architectureSummary: [
      'Autonomous agent monitors incoming candidate applications',
      'Evaluates skill depth and role relevance using custom prompts',
      'Drafts context-aware personalized interview invitations',
      'Escalates exceptions and edge-cases to senior recruiters',
    ],
    impactFocus: 'Recruiter Co-Pilot & First-Line Candidate Filter',
  },
  {
    id: 'project-3',
    title: 'Recruitment WhatsApp Automation',
    badge: 'Building',
    badgeColor: 'amber',
    description:
      'Automated candidate communication and follow-up workflows through WhatsApp for instant response and engagement.',
    problemSolved:
      'Solves the low email response rate problem by engaging candidates where they are most responsive, cutting outreach turnaround time to minutes.',
    techTags: ['WhatsApp', 'n8n', 'AI', 'APIs'],
    architectureSummary: [
      'Webhook connection to WhatsApp Business API',
      'Automated initial qualification and availability screening bot',
      'Calendar link dispatch and reminder follow-up sequences',
      'Instant sync of conversation status back to ATS database',
    ],
    impactFocus: 'High-Response Mobile Outreach & Automated Nudges',
  },
  {
    id: 'project-4',
    title: 'Recruitment CRM + ATS',
    badge: 'Concept',
    badgeColor: 'indigo',
    description:
      'A centralized recruitment platform concept connecting requirements, candidates, recruiters, clients and recruitment workflows.',
    problemSolved:
      'Eliminates siloed communication and lost candidate histories by linking client accounts, job requisitions, recruiter assignments, and live pipeline status.',
    techTags: ['CRM', 'ATS', 'AI', 'Automation'],
    architectureSummary: [
      'Unified database linking client orders to candidate pools',
      'Automated status change webhooks updating all stakeholders',
      'Recruiter productivity and placement velocity tracking',
      'Secure candidate document repository with versioning',
    ],
    impactFocus: 'Single Source of Truth for Staffing Agencies',
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2020 – 2022',
    company: 'Dhi Technologies Private Limited',
    role: 'Quality Assurance Engineer',
    details: 'I worked on IoT platforms, API testing, mobile testing, Jira and Tosca.',
  },
  {
    id: 'exp-2',
    period: '2018',
    company: 'Qualssqud Private Limited',
    role: 'Software Engineer / QA',
    details: 'Conducted software engineering and quality assurance workflows, system verification, and test execution.',
  },
  {
    id: 'exp-3',
    period: '2017 – 2018',
    company: 'VSpace.Technology',
    role: 'Software Engineer',
    details: 'Engineered software solutions, test suites, and backend application verification procedures.',
  },
  {
    id: 'edu-1',
    period: '2014 – 2017',
    company: 'M.I.E.T. Engineering College',
    role: 'Bachelor of Engineering — Information Technology',
    details: 'Graduated with core foundational background in Information Technology, systems engineering, databases, and algorithms.',
    isEducation: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'AI & Automation',
    skills: ['AI Agents', 'Workflow Automation', 'n8n', 'LLMs', 'AI Recruitment Systems'],
  },
  {
    title: 'Recruitment Technology',
    skills: [
      'ATS',
      'CRM',
      'Resume Screening',
      'Candidate Matching',
      'WhatsApp Automation',
      'AI Voice Agents',
    ],
  },
  {
    title: 'Technical & Engineering',
    skills: ['API Testing', 'Postman', 'SQL', 'Tosca', 'Jira'],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Tosca Automation Testing Tool',
    status: 'Certified',
    issuer: 'Tricentis Tosca Automation',
    focus: 'Enterprise Test Automation & Workflow Verification',
  },
];
