export type CareerModeId = 'red-team' | 'blue-team' | 'engineer';

export type ProjectCategory =
  | 'All Projects'
  | 'Red Team'
  | 'Blue Team / DFIR'
  | 'Security Engineering'
  | 'AI & Intelligent Systems';

export type ProjectStatus =
  | 'Interactive Beta / Ongoing Development'
  | 'Ongoing Development'
  | 'Active Development'
  | 'In Development'
  | 'Development'
  | 'Completed Internship Project'
  | 'Early-Stage Development / Specification'
  | 'Product Planning & Development'
  | 'Development / Hackathon Project';

export type ProjectVisualVariant =
  | 'image-cover'
  | 'athena-agents'
  | 'ctf-workspace'
  | 'bughunter-policy'
  | 'sarathi-core'
  | 'briefready-diff'
  | 'image-cipher'
  | 'password-entropy'
  | 'scapy-packets'
  | 'bandit-ast';

export interface CareerMode {
  id: CareerModeId;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  accentHex: string;
  secondaryHex: string;
  ctaLabel: string;
  targetSection: string;
  highlightedSkills: string[];
  featuredProjectIds: string[];
  networkTitle: string;
  networkNodes: string[];
  terminalPreview: string[];
}

export interface JourneyPath {
  id: string;
  title: string;
  summary: string;
  interests: string[];
  technologies: string[];
  projectIds: string[];
  mode: CareerModeId;
}

export interface DomainPathway {
  id: CareerModeId;
  label: string;
  headline: string;
  description: string;
  areasOfInterest: string[];
  technologies: string[];
  relatedProjectIds: string[];
  workflowTitle?: string;
  workflowNote?: string;
  workflowSteps?: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  filterCategories: Exclude<ProjectCategory, 'All Projects'>[];
  relatedModes: CareerModeId[];
  status: ProjectStatus;
  statusTone: 'active' | 'beta' | 'early' | 'completed';
  featuredLayout: 'hero' | 'wide' | 'standard';
  coverImage?: string;
  coverAlt?: string;
  visualKind: 'concept-render' | 'concept-mockup';
  visualVariant: ProjectVisualVariant;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  engineeringAreas: string[];
  integrityNote?: string;
  metaBadge?: string;
  githubUrl: string | null;
  architectureId?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  domain: CareerModeId;
  summary: string;
  highlights: string[];
  relatedProjectIds: string[];
  visualCaption: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  dateOrPeriod: string;
  type: 'certification' | 'hackerrank' | 'ctf-workshop' | 'candidate';
  statusNote: string;
  verificationUrl: string | null;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: {
    name: string;
    relatedProjectIds: string[];
  }[];
}

export interface InterestDomain {
  id: string;
  title: string;
  mode: CareerModeId;
  items: string[];
}

export interface RoadmapStage {
  stage: string;
  title: string;
  focus: string;
  tools: string[];
}

export interface RoadmapTrack {
  id: CareerModeId;
  title: string;
  subtitle: string;
  stages: RoadmapStage[];
}

export interface ArchitectureStage {
  id: string;
  label: string;
  role: string;
  details: string;
  controls: string[];
}

export interface ArchitecturePipeline {
  id: string;
  projectId: string;
  projectName: string;
  subtitle: string;
  honestyDisclaimer: string;
  stages: ArchitectureStage[];
}

export interface ResumeTrack {
  id: CareerModeId;
  title: string;
  subtitle: string;
  focusSummary: string;
  highlightedProjects: string[];
  keyTools: string[];
  pdfPath: string | null;
  placeholderNote: string;
}

export interface GitHubRepoFallback {
  name: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  language: string;
  topics: string[];
  updatedAt: string | null;
}
