import type { StaticImageData } from 'next/image';

// ─── EXISTING IMPORTS (keep as-is from your original file) ───────────────────
import {
  frontend,
  backend,
  ux,
  prototyping,
  javascript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  git,
  nyeusi,
} from '../assets';

import mern from '../assets/icons/mern.png';
import aws from '../assets/icons/aws.png';
import mongodb from '../assets/tech/mongodb.png';
import bootstrap from '../assets/tech/bootstrap.png';
import material from '../assets/tech/material.png';
import vite from '../assets/tech/vite.png';

import persevere from '../assets/icons/persevere.png';
import ciw from '../assets/icons/ciw.png';
import freecodecamp from '../assets/icons/freecodecamp.png';

import wealthMap from '../assets/projects/wealthMap.jpg';
import perfectClean from '../assets/projects/perfectClean.jpg';

// Viewport screenshots of live sites (signed-out screens only for private apps)
import talentConnectProject   from '../assets/projects/talentConnect.jpeg';
import persevereTechProject   from '../assets/projects/persevereTechSolutions.jpeg';
import banyanSolutionsProject from '../assets/projects/banyanSolutions.jpeg';
import researchDbProject      from '../assets/projects/nationalResearchDb.jpeg';
import custodianProject       from '../assets/projects/custodian.jpeg';

// ─── NEW LOCAL IMPORTS (assets downloaded via download-assets.sh) ────────────
import banyanlabs  from '../assets/icons/banyanlabs.png';
import typescript  from '../assets/tech/typescript.png';
import nextjs      from '../assets/tech/nextjs.png';
import postgresql  from '../assets/tech/postgresql.png';
import supabase    from '../assets/tech/supabase.png';
import firebase    from '../assets/tech/firebase.png';
import docker      from '../assets/tech/docker.png';
import python      from '../assets/tech/python.png';
import n8n         from '../assets/tech/n8n.png';
import jonaProject     from '../assets/projects/jona.jpg';
import compassProject  from '../assets/projects/compass.jpg';
import nexaraProject   from '../assets/projects/nexara.png';
import homeSourcetn   from '../assets/projects/homesourcetn.jpg';
// ─────────────────────────────────────────────────────────────────────────────

export interface NavLink {
  id: string;
  title: string;
}

export interface Service {
  title: string;
  icon: StaticImageData | string;
}

export interface Technology {
  name: string;
  icon: StaticImageData | string;
}

export interface ProjectTag {
  name: string;
  color: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  tags: ProjectTag[];
  image: StaticImageData | string;
  repo: string;
  demo: string;
}

export interface Experience {
  title: string;
  company_name: string;
  icon: StaticImageData | string;
  iconBg: string;
  date: string;
}

export const navLinks: NavLink[] = [
  { id: 'about', title: 'About' },
  { id: 'projects', title: 'Projects' },
  { id: 'contact', title: 'Contact' },
];

// ─── SERVICES ────────────────────────────────────────────────────────────────
const services: Service[] = [
  { title: 'Full-Stack MERN / Next.js',       icon: frontend },
  { title: 'Cloud & DevOps (AWS)',             icon: aws },
  { title: 'AI & Automation',                 icon: backend },
  { title: 'Database Architecture',           icon: mern },
  { title: 'UI/UX & Accessible Design',       icon: ux },
  { title: 'TypeScript & Quality Assurance',  icon: prototyping },
];

// ─── TECHNOLOGIES (3D BALL ICONS) ────────────────────────────────────────────
const technologies: Technology[] = [
  { name: 'TypeScript',     icon: typescript },
  { name: 'React JS',       icon: reactjs },
  { name: 'Next.js',        icon: nextjs },
  { name: 'Node JS',        icon: nodejs },
  { name: 'PostgreSQL',     icon: postgresql },
  { name: 'MongoDB',        icon: mongodb },
  { name: 'Supabase',       icon: supabase },
  { name: 'Firebase',       icon: firebase },
  { name: 'AWS',            icon: aws },
  { name: 'Docker',         icon: docker },
  { name: 'Tailwind CSS',   icon: tailwind },
  { name: 'n8n Automation', icon: n8n },
  { name: 'Python',         icon: python },
  { name: 'Redux Toolkit',  icon: redux },
  { name: 'Git',            icon: git },
];

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────
const experiences: Experience[] = [
  {
    title: 'Junior Software Developer w/PM ojt',
    company_name: 'Banyan Labs (via Persevere)',
    icon: banyanlabs,
    iconBg: '#1A1A2E',
    date: 'Oct 2026 - current',
  },
  {
    title: 'Entry Level Software Developer ',
    company_name: 'Banyan Labs (via Persevere)',
    icon: banyanlabs,
    iconBg: '#1A1A2E',
    date: 'June 2026 - Oct 2026',
  },
  {
    title: 'Full Stack Developer ',
    company_name: 'Banyan Labs (via Persevere)',
    icon: banyanlabs,
    iconBg: '#1A1A2E',
    date: 'Oct 2025 - June 2026',
  },
  {
    title: 'Full Stack MERN Web Dev Instructor Assistant',
    company_name: 'Persevere Community (Cohorts 14 & 16 + Incarcerated Students)',
    icon: persevere,
    iconBg: '#0A74DA',
    date: 'Jan 2025 - Sept 2025',
  },
  {
    title: 'Full Stack MERN Developer',
    company_name: 'Persevere Community',
    icon: persevere,
    iconBg: '#0A74DA',
    date: 'Jan 2023 - Jan 2025',
  },
  {
    title: 'AWS Solutions Architect in Training',
    company_name: 'Self-Directed Learning',
    icon: aws,
    iconBg: '#FF9900',
    date: 'Jan 2025 - Present',
  },
  {
    title: 'CIW JavaScript Specialist Candidate',
    company_name: 'Self-Study / Exam Prep',
    icon: ciw,
    iconBg: '#0080FF',
    date: 'Jul 2025 - Present',
  },
  {
    title: 'Certified Full Stack Developer',
    company_name: 'FreeCodeCamp',
    icon: freecodecamp,
    iconBg: '#006400',
    date: 'Completed Aug 2023',
  },
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────
const projects: Project[] = [
  {
    id: 'project-1',
    name: 'JONA — Job Oportunity and Next Step Action Workforce Intelligence',
    description:
      "AI-powered career platform built at Banyan Labs. Scores every job opportunity 0–100 against a participant's skills, resume, certifications, and career goals. Powering real employment outcomes for underserved communities.",
    tags: [
      { name: 'next.js',    color: 'blue-text-gradient' },
      { name: 'typescript', color: 'green-text-gradient' },
      { name: 'AI / RAG',   color: 'pink-text-gradient' },
    ],
    image: jonaProject,
    repo: '',
    demo: 'https://jona.careers',
  },
  {
    id: 'project-2',
    name: 'NEXARA Banyan Labs — Agentic Onboarding Portal',
    description:
      "UI/UX optimization and dev contributions on Banyan Labs' production Onboarding Portal. Built on Next.js 16 + React 19 with Firebase, drag-and-drop workflows, PDF generation, and Zod-validated forms — handling OJT applications and participant referrals across staging and production environments.",
    tags: [
      { name: 'next.js 16',  color: 'blue-text-gradient' },
      { name: 'firebase',    color: 'green-text-gradient' },
      { name: 'typescript',  color: 'pink-text-gradient' },
    ],
    image: nexaraProject,
    repo: '',
    demo: 'https://banyan-onboarding-portal--banyan-labs-training.us-east4.hosted.app/welcome',
  },
  {
    id: 'project-3',
    name: 'COMPASS — Transitional Housing OS',
    description:
      'Trauma-informed digital ecosystem for transitional housing programs. Mutual accountability, real-time coaching, and predictive risk alerts — built on radical transparency, not surveillance. Navigation, not control.',
    tags: [
      { name: 'next.js',    color: 'blue-text-gradient' },
      { name: 'supabase',   color: 'green-text-gradient' },
      { name: 'postgresql', color: 'pink-text-gradient' },
    ],
    image: compassProject,
    repo: '',
    demo: 'https://banyanlabs.io/products/compass',
  },
  {
    id: 'project-5',
    name: 'HommeSourcetn',
    description:
      'HomeSource - Your Path to Sustainable Homeownership in East Tennessee',
    tags: [
      { name: 'react',    color: 'blue-text-gradient' },
      { name: 'rest api', color: 'green-text-gradient' },
      { name: 'scss',     color: 'pink-text-gradient' },
    ],
    image: homeSourcetn,
    repo: '',
    demo: 'https://homesource--hset-website.us-east4.hosted.app/',
  },
  {
    id: 'project-4',
    name: 'Persevere Talent Connect — AI Career Coach & Job Board',
    description:
      "Standalone employment app for Persevere participants. An AI career coach (Vertex AI Gemini) helps with resumes, cover letters, and interview practice, alongside a resume builder with PDF export, a live Adzuna job board with AI best-fit ranking, daily weekday job leads, and scheduled coaching. Built privacy-first: data minimization, least-privilege Firestore rules, and staff access that never reaches chat history.",
    tags: [
      { name: 'sveltekit',      color: 'blue-text-gradient' },
      { name: 'typescript',     color: 'green-text-gradient' },
      { name: 'firebase',       color: 'pink-text-gradient' },
      { name: 'vertex ai',      color: 'blue-text-gradient' },
    ],
    image: talentConnectProject,
    repo: '',
    demo: 'https://persevere-talent-connect.web.app',
  },
  {
    id: 'project-6',
    name: 'Persevere Technology Solutions',
    description:
      "The public home for COMPASS and Talent Connect on perseverenow.org — a story-driven, presentable deck with persona narratives, step-by-step product walkthrough previews, and a request-a-demo flow. Built as a shared React component package that ships the same accessible experience into multiple host sites, tested with Vitest, Playwright, and Lighthouse CI.",
    tags: [
      { name: 'react',      color: 'blue-text-gradient' },
      { name: 'typescript', color: 'green-text-gradient' },
      { name: 'next.js',    color: 'pink-text-gradient' },
      { name: 'playwright', color: 'blue-text-gradient' },
    ],
    image: persevereTechProject,
    repo: '',
    demo: 'https://perseverenow.org/technology-solutions',
  },
  {
    id: 'project-7',
    name: 'Banyan Labs Tech Solutions',
    description:
      "The Banyan Labs edition of the Tech Solutions experience, presenting COMPASS and Talent Connect to partner organizations in reentry, transitional housing, and workforce development. Adds a four-step partnership path — discovery, demo, solution planning, partnership — on top of the shared component package, embedded in banyanlabs.io.",
    tags: [
      { name: 'next.js 16',    color: 'blue-text-gradient' },
      { name: 'typescript',    color: 'green-text-gradient' },
      { name: 'tailwind css',  color: 'pink-text-gradient' },
      { name: 'framer motion', color: 'blue-text-gradient' },
    ],
    image: banyanSolutionsProject,
    repo: '',
    demo: 'https://banyanlabs.io/solutions',
  },
  {
    id: 'project-8',
    name: 'Persevere National Research Database',
    description:
      "Internal research and partnership intelligence platform for Persevere's national outreach. Turns OJT students' spreadsheet research into a normalized Supabase/PostgreSQL database of states, agencies, facilities, and contacts via a Python ingestion pipeline, with a React dashboard for progress tracking, QA queues, and Gemini-assisted data review.",
    tags: [
      { name: 'react 19',   color: 'blue-text-gradient' },
      { name: 'typescript', color: 'green-text-gradient' },
      { name: 'postgresql', color: 'pink-text-gradient' },
      { name: 'python',     color: 'blue-text-gradient' },
    ],
    image: researchDbProject,
    repo: '',
    demo: '',
  },
  {
    id: 'project-9',
    name: 'Custodian — AI Agent Governance & Audit',
    description:
      "A governance and audit layer for autonomous AI agents. Python and JS/TS SDKs wrap LangChain, Claude Agent SDK, and OpenAI Agents SDK tool calls; a Go ingestion service writes every action to a hash-chained, tamper-evident store with field-level encryption; a Next.js dashboard gives compliance teams the audit trail. Multi-tenant with isolation tested at three layers.",
    tags: [
      { name: 'go',         color: 'blue-text-gradient' },
      { name: 'next.js',    color: 'green-text-gradient' },
      { name: 'typescript', color: 'pink-text-gradient' },
      { name: 'postgresql', color: 'blue-text-gradient' },
    ],
    image: custodianProject,
    repo: '',
    demo: 'https://custodian-tan-psi.vercel.app',
  },
  // {
  //   id: 'project-10',
  //   name: 'Nyeusi Fest Site',
  //   description:
  //     'Demo concert website for a music festival — immersive, animated, and built to feel alive.',
  //   tags: [
  //     { name: 'react', color: 'blue-text-gradient' },
  //     { name: 'css',   color: 'green-text-gradient' },
  //     { name: 'vite',  color: 'pink-text-gradient' },
  //   ],
  //   image: nyeusi,
  //   repo: 'https://github.com/shaqdeff/Nyeusi-Fest-Site',
  //   demo: 'https://shaqdeff.github.io/Nyeusi-Fest-Site/',
  // },
];

export { services, technologies, experiences, projects };