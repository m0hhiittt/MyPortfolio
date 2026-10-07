// ============================================================
// All the text content of the portfolio lives in this file.
// To change something on the site, edit it here — no need to
// touch the components.
// ============================================================

import type { LogoKey, ScreenKey } from './images'

// ---------- Personal info ----------
export const profile = {
  firstName: 'Mohit',
  lastName: 'Arora',
  title: 'Full Stack .NET Developer',
  subtitle: 'Cloud & DevOps Engineer',
  intro:
    'I build scalable full-stack applications and cloud infrastructure using .NET, React, Azure, Docker, Terraform, and modern DevOps practices.',
  email: 'mohanarora987@gmail.com',
  github: 'https://github.com/m0hhiittt',
  linkedin: 'https://www.linkedin.com/in/mohan-arora-as5608/',
  // The resume PDF sits in the /public folder, so it is served from the site root.
  resumeUrl: '/Mohan_Arora_Resume.pdf',
}

// ---------- Navigation (label + section id) ----------
export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'Stack', id: 'stack' },
  { label: 'Featured', id: 'featured' },
  { label: 'Architecture', id: 'architecture' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'DevOps', id: 'devops' },
  { label: 'Contact', id: 'contact' },
]

// Words typed out one by one under the hero title
export const typedWords = ['scalable .NET APIs', 'React interfaces', 'Azure infrastructure', 'CI/CD pipelines']

// ---------- Tech stack grid ----------
// logo: null shows a "TS" badge instead of an image
export const techStack: { logo: LogoKey | null; name: string; text: string }[] = [
  { logo: 'net', name: '.NET / C#', text: 'Building scalable APIs and backend services.' },
  { logo: 'react', name: 'React', text: 'Creating responsive and interactive user interfaces.' },
  { logo: null, name: 'TypeScript', text: 'Type-safe code for reliable front ends.' },
  { logo: 'swagger', name: 'Swagger', text: 'Documenting and testing REST APIs.' },
  { logo: 'azure', name: 'Azure', text: 'Deploying and managing cloud infrastructure.' },
  { logo: 'docker', name: 'Docker', text: 'Containerizing applications for consistent deployments.' },
  { logo: 'tf', name: 'Terraform', text: 'Infrastructure as Code for Azure environments.' },
  { logo: 'sql', name: 'SQL', text: 'Designing and managing relational databases.' },
  { logo: 'ado', name: 'Azure DevOps', text: 'Pipelines, boards and release automation.' },
  { logo: 'git', name: 'Git', text: 'Version control and source code management.' },
  { logo: 'gh', name: 'GitHub', text: 'Code hosting, reviews and collaboration.' },
]

// ---------- The two auto-scrolling rows under the stats ----------
export const marqueeRow1: { logo: LogoKey; name: string }[] = [
  { logo: 'kv', name: 'Key Vault' },
  { logo: 'agw', name: 'App Gateway' },
  { logo: 'acr', name: 'Container Registry' },
  { logo: 'aca', name: 'Container Apps' },
  { logo: 'nginx', name: 'Nginx' },
]
export const marqueeRow2: { logo: LogoKey; name: string }[] = [
  { logo: 'linux', name: 'Linux' },
  { logo: 'vsc', name: 'VS Code' },
  { logo: 'swagger', name: 'Swagger' },
  { logo: 'git', name: 'Git' },
]

// ---------- CI/CD pipeline (DevOps section) ----------
// Only 4 stages. The "stages" number in the stats row is
// calculated from this list, so the two always match.
export const pipelineStages = [
  { name: 'Build', text: 'Compiles the code and runs the tests.' },
  { name: 'Infrastructure', text: 'Terraform creates or updates the Azure resources.' },
  { name: 'Docker Image', text: 'Packages the app and pushes it to Azure Container Registry.' },
  { name: 'Release', text: 'Deploys through Dev, QA, Staging and Production.' },
]

export const devopsCards = [
  { title: 'CI/CD', text: 'Automated build, validation, and deployment.' },
  { title: 'Docker', text: 'Containerized application deployment.' },
  { title: 'ACR', text: 'Central Docker image registry.' },
  { title: 'Terraform', text: 'Infrastructure as Code.' },
  { title: 'Azure Container Apps', text: 'Container-based application hosting.' },
  { title: 'Azure DevOps', text: 'Pipeline automation.' },
]

// ---------- Featured project (TranscribeVideo) ----------
export const featuredChips = ['.NET', 'React', 'TypeScript', 'SQL', 'Docker', 'Azure', 'Terraform', 'Azure DevOps']
export const featuredFacts = [
  { label: 'Frontend', value: 'React + TypeScript' },
  { label: 'Backend', value: 'ASP.NET Core' },
  { label: 'Database', value: 'Azure SQL' },
  { label: 'Infrastructure', value: 'Terraform + Azure' },
  { label: 'Deployment', value: 'Docker + Azure Container Apps' },
]
export const liveDemoUrl = 'https://transcribevideo-ui.whitesand-155d0159.centralindia.azurecontainerapps.io/'

// ---------- Experience ----------
export const experience = [
  {
    date: '2024 - Present',
    role: 'Full Stack Developer',
    points: [
      'Developed .NET APIs.',
      'Built React/TypeScript interfaces.',
      'Worked with SQL databases.',
      'Implemented authentication and authorization.',
      'Worked with Docker containers.',
    ],
  },
  {
    date: '2026 - Present',
    role: 'Cloud & DevOps Engineer',
    points: [
      'Started working with Azure and Azure Container Apps.',
      'Secured secrets with Key Vault and Managed Identity.',
      'Automated infrastructure with Terraform.',
      'Built Azure DevOps CI/CD pipelines.',
      'Configured Application Gateway, WAF and Log Analytics.',
    ],
  },
]

// ---------- Projects ----------
export const projects: {
  title: string
  text: string
  chips: string[]
  image: 'transcribe' | ScreenKey
  buttonLabel: string
  buttonUrl: string
}[] = [
  {
    title: 'TranscribeVideo',
    text: 'Video transcription platform running on Azure Container Apps.',
    chips: ['.NET', 'React', 'Azure', 'Terraform'],
    image: 'transcribe',
    buttonLabel: 'Live Demo',
    buttonUrl: liveDemoUrl,
  },
  {
    title: 'Digital Patient Care',
    text: 'Role-based clinic system for admins, doctors and patients.',
    chips: ['.NET', 'React', 'SQL'],
    image: 'login',
    buttonLabel: 'View Case Study',
    buttonUrl: '#patient-care',
  },
]

// ---------- Patient Care case study screenshots ----------
export const caseStudyRoles = ['All', 'Auth', 'Patient', 'Doctor', 'Admin']
export const caseStudyShots: { role: string; title: string; image: ScreenKey }[] = [
  { role: 'Auth', title: 'Login with role selection', image: 'login' },
  { role: 'Auth', title: 'Patient registration', image: 'register' },
  { role: 'Patient', title: 'Patient dashboard', image: 'patient' },
  { role: 'Doctor', title: 'Doctor dashboard', image: 'doc_dash' },
  { role: 'Doctor', title: 'Appointment approval', image: 'doc_appt' },
  { role: 'Doctor', title: 'Add prescription', image: 'rx' },
  { role: 'Admin', title: 'Admin dashboard', image: 'adm_dash' },
  { role: 'Admin', title: 'Manage doctors', image: 'adm_doctors' },
  { role: 'Admin', title: 'All appointments', image: 'adm_appt' },
  { role: 'Admin', title: 'Departments', image: 'adm_dept' },
]

// ---------- Big outlined text bands ----------
export const keywordsTop = 'CLOUD ✦ DEVOPS ✦ .NET ✦ AZURE ✦ REACT ✦ CLOUD ✦ DEVOPS ✦ .NET ✦ AZURE ✦ REACT ✦'
export const keywordsBottom = 'TERRAFORM ✦ DOCKER ✦ CI/CD ✦ SQL ✦ TYPESCRIPT ✦ TERRAFORM ✦ DOCKER ✦ CI/CD ✦ SQL ✦ TYPESCRIPT ✦'
