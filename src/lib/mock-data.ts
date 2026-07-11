// Realistic mock data for HireAI recruitment platform.

export type PipelineStage = "applied" | "screening" | "interview" | "offer" | "hired" | "rejected";

export const PIPELINE_STAGES: { id: PipelineStage; label: string; color: string }[] = [
  { id: "applied", label: "Applied", color: "bg-slate-400" },
  { id: "screening", label: "AI Screening", color: "bg-primary" },
  { id: "interview", label: "Interview", color: "bg-chart-3" },
  { id: "offer", label: "Offer", color: "bg-warning" },
  { id: "hired", label: "Hired", color: "bg-success" },
  { id: "rejected", label: "Rejected", color: "bg-destructive" },
];

export type Candidate = {
  id: string;
  name: string;
  initials: string;
  title: string;
  previousCompany: string;
  location: string;
  score: number;
  skills: string[];
  matchedSkills: string[];
  missingSkills: string[];
  experienceYears: number;
  education: string;
  stage: PipelineStage;
  appliedFor: string;
  appliedAt: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  email: string;
  avatar?: string;
};

export const CANDIDATES: Candidate[] = [
  {
    id: "c1",
    name: "Sarah Jenkins",
    initials: "SJ",
    title: "Senior Product Engineer",
    previousCompany: "Stripe",
    location: "San Francisco, CA",
    score: 98,
    skills: ["TypeScript", "React", "Go", "Postgres", "Distributed Systems"],
    matchedSkills: ["TypeScript", "React", "Go", "Postgres"],
    missingSkills: ["Rust"],
    experienceYears: 8,
    education: "B.S. Computer Science, Stanford",
    stage: "screening",
    appliedFor: "Staff Product Engineer",
    appliedAt: "2d ago",
    summary:
      "Exceptional full-stack engineer with 8 years scaling payments infrastructure at Stripe. Strong signal on ownership, mentorship, and API design.",
    strengths: ["Payments domain expertise", "Design systems", "Tech lead experience"],
    weaknesses: ["Limited exposure to Rust", "No ML background"],
    email: "sarah.jenkins@example.com",
  },
  {
    id: "c2",
    name: "Marcus Chen",
    initials: "MC",
    title: "Staff Backend Engineer",
    previousCompany: "Vercel",
    location: "Remote (US)",
    score: 94,
    skills: ["Rust", "TypeScript", "Kubernetes", "gRPC", "Postgres"],
    matchedSkills: ["Rust", "TypeScript", "Kubernetes"],
    missingSkills: ["Payments"],
    experienceYears: 9,
    education: "M.S. Systems, CMU",
    stage: "interview",
    appliedFor: "Staff Product Engineer",
    appliedAt: "3d ago",
    summary:
      "Systems specialist with deep Rust and edge-runtime experience. Led the edge functions team at Vercel.",
    strengths: ["Edge & serverless expertise", "Performance profiling", "Open-source visibility"],
    weaknesses: ["Less product-focused work"],
    email: "marcus.chen@example.com",
  },
  {
    id: "c3",
    name: "Elena Rodriguez",
    initials: "ER",
    title: "Senior Product Designer",
    previousCompany: "Linear",
    location: "New York, NY",
    score: 91,
    skills: ["Figma", "Design Systems", "Prototyping", "Motion", "Frontend"],
    matchedSkills: ["Figma", "Design Systems", "Prototyping"],
    missingSkills: ["User research"],
    experienceYears: 7,
    education: "BFA Interaction Design, RISD",
    stage: "screening",
    appliedFor: "Senior Product Designer",
    appliedAt: "1d ago",
    summary:
      "Craft-obsessed designer with a strong track record shipping polished B2B SaaS product surfaces.",
    strengths: ["Interaction craft", "Cross-functional partnership"],
    weaknesses: ["Limited leadership scope"],
    email: "elena.r@example.com",
  },
  {
    id: "c4",
    name: "Jamal Washington",
    initials: "JW",
    title: "ML Engineer",
    previousCompany: "Anthropic",
    location: "San Francisco, CA",
    score: 89,
    skills: ["Python", "PyTorch", "LLMs", "Distributed Training"],
    matchedSkills: ["Python", "PyTorch", "LLMs"],
    missingSkills: ["Frontend"],
    experienceYears: 6,
    education: "Ph.D. ML, MIT",
    stage: "offer",
    appliedFor: "Senior ML Engineer",
    appliedAt: "5d ago",
    summary:
      "Applied research engineer with production LLM experience. Comfortable with training and inference pipelines.",
    strengths: ["LLM depth", "Research background"],
    weaknesses: ["Newer to full-stack shipping"],
    email: "jamal.w@example.com",
  },
  {
    id: "c5",
    name: "Priya Patel",
    initials: "PP",
    title: "Frontend Engineer",
    previousCompany: "Notion",
    location: "Remote (Global)",
    score: 87,
    skills: ["React", "TypeScript", "Next.js", "GraphQL"],
    matchedSkills: ["React", "TypeScript", "Next.js"],
    missingSkills: ["Backend"],
    experienceYears: 5,
    education: "B.S. CS, IIT Bombay",
    stage: "applied",
    appliedFor: "Senior Frontend Engineer",
    appliedAt: "6h ago",
    summary: "Product-minded frontend engineer with a strong bias for shipping.",
    strengths: ["Frontend velocity", "Accessibility"],
    weaknesses: ["Limited systems work"],
    email: "priya.p@example.com",
  },
  {
    id: "c6",
    name: "David Kim",
    initials: "DK",
    title: "Engineering Manager",
    previousCompany: "Figma",
    location: "New York, NY",
    score: 85,
    skills: ["Leadership", "Hiring", "React", "Systems"],
    matchedSkills: ["Leadership", "Hiring"],
    missingSkills: ["Payments"],
    experienceYears: 12,
    education: "B.S. CS, Cornell",
    stage: "interview",
    appliedFor: "Engineering Manager",
    appliedAt: "4d ago",
    summary: "Experienced EM with a track record of scaling teams from 5 to 30.",
    strengths: ["People leadership", "Recruiting"],
    weaknesses: ["Distant from IC work"],
    email: "david.kim@example.com",
  },
  {
    id: "c7",
    name: "Amelia Thorne",
    initials: "AT",
    title: "Product Manager",
    previousCompany: "Airbnb",
    location: "San Francisco, CA",
    score: 82,
    skills: ["Product Strategy", "Analytics", "SQL", "Roadmapping"],
    matchedSkills: ["Product Strategy", "Analytics"],
    missingSkills: ["B2B experience"],
    experienceYears: 7,
    education: "MBA, Wharton",
    stage: "hired",
    appliedFor: "Senior PM",
    appliedAt: "12d ago",
    summary: "Consumer PM transitioning to B2B. Strong analytical rigor.",
    strengths: ["Data fluency", "Consumer craft"],
    weaknesses: ["No enterprise sales cycle experience"],
    email: "amelia.t@example.com",
  },
  {
    id: "c8",
    name: "Noah Bergström",
    initials: "NB",
    title: "DevOps Engineer",
    previousCompany: "Cloudflare",
    location: "Remote (EU)",
    score: 78,
    skills: ["Terraform", "AWS", "Kubernetes", "CI/CD"],
    matchedSkills: ["Terraform", "Kubernetes"],
    missingSkills: ["GCP"],
    experienceYears: 6,
    education: "M.S. CS, KTH",
    stage: "applied",
    appliedFor: "Senior DevOps Engineer",
    appliedAt: "1d ago",
    summary: "Reliable infra engineer with edge networking depth.",
    strengths: ["Networking", "Automation"],
    weaknesses: ["Less product exposure"],
    email: "noah.b@example.com",
  },
  {
    id: "c9",
    name: "Fatima Al-Hassan",
    initials: "FA",
    title: "Data Engineer",
    previousCompany: "Snowflake",
    location: "Austin, TX",
    score: 76,
    skills: ["Python", "SQL", "Airflow", "dbt"],
    matchedSkills: ["Python", "SQL", "dbt"],
    missingSkills: ["Streaming"],
    experienceYears: 5,
    education: "B.S. CS, UT Austin",
    stage: "rejected",
    appliedFor: "Data Engineer",
    appliedAt: "8d ago",
    summary: "Solid warehouse-focused data engineer.",
    strengths: ["Warehouse depth"],
    weaknesses: ["Limited real-time systems"],
    email: "fatima.a@example.com",
  },
];

export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Contract" | "Part-time";
  remote: boolean;
  salaryMin: number;
  salaryMax: number;
  applicants: number;
  aiMatches: number;
  status: "Open" | "Draft" | "Closed";
  posted: string;
  company?: string;
  description?: string;
};

export const JOBS: Job[] = [
  {
    id: "j1",
    title: "Staff Product Engineer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    remote: true,
    salaryMin: 220000,
    salaryMax: 280000,
    applicants: 284,
    aiMatches: 42,
    status: "Open",
    posted: "5d ago",
    company: "HireAI",
    description: "Own core product surfaces end-to-end.",
  },
  {
    id: "j2",
    title: "Senior Product Designer",
    department: "Design",
    location: "New York, NY",
    type: "Full-time",
    remote: true,
    salaryMin: 180000,
    salaryMax: 230000,
    applicants: 156,
    aiMatches: 18,
    status: "Open",
    posted: "3d ago",
    company: "HireAI",
  },
  {
    id: "j3",
    title: "Senior ML Engineer",
    department: "AI",
    location: "San Francisco, CA",
    type: "Full-time",
    remote: false,
    salaryMin: 240000,
    salaryMax: 320000,
    applicants: 89,
    aiMatches: 12,
    status: "Open",
    posted: "1w ago",
    company: "HireAI",
  },
  {
    id: "j4",
    title: "Engineering Manager, Platform",
    department: "Engineering",
    location: "Remote (US)",
    type: "Full-time",
    remote: true,
    salaryMin: 250000,
    salaryMax: 320000,
    applicants: 62,
    aiMatches: 8,
    status: "Open",
    posted: "2w ago",
    company: "HireAI",
  },
  {
    id: "j5",
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "Remote (Global)",
    type: "Full-time",
    remote: true,
    salaryMin: 180000,
    salaryMax: 240000,
    applicants: 421,
    aiMatches: 55,
    status: "Open",
    posted: "6d ago",
    company: "HireAI",
  },
  {
    id: "j6",
    title: "Senior DevOps Engineer",
    department: "Infrastructure",
    location: "Remote (EU)",
    type: "Full-time",
    remote: true,
    salaryMin: 160000,
    salaryMax: 210000,
    applicants: 74,
    aiMatches: 9,
    status: "Draft",
    posted: "2d ago",
    company: "HireAI",
  },
];

export const APPLICATION_TREND = [
  { day: "Mon", applications: 32, matches: 5 },
  { day: "Tue", applications: 48, matches: 7 },
  { day: "Wed", applications: 61, matches: 9 },
  { day: "Thu", applications: 55, matches: 11 },
  { day: "Fri", applications: 78, matches: 14 },
  { day: "Sat", applications: 24, matches: 3 },
  { day: "Sun", applications: 18, matches: 2 },
];

export const FUNNEL = [
  { stage: "Applied", count: 1284 },
  { stage: "Screened", count: 412 },
  { stage: "Interviewed", count: 96 },
  { stage: "Offered", count: 24 },
  { stage: "Hired", count: 18 },
];

export function formatSalary(min: number, max: number) {
  const fmt = (n: number) => `$${Math.round(n / 1000)}k`;
  return `${fmt(min)} – ${fmt(max)}`;
}
