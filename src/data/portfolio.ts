import { Database, LayoutTemplate, ServerCog } from 'lucide-react'

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
]

export const stackGroups = [
  {
    label: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication'],
  },
  {
    label: 'Data',
    items: ['SQL', 'PostgreSQL', 'Database Design', 'Data Modeling'],
  },
  {
    label: 'Tools',
    items: ['Git', 'GitHub', 'Vite', 'Responsive Design'],
  },
]

export const fullStackLayers = [
  {
    number: '01',
    label: 'Interface',
    detail: 'React',
    icon: LayoutTemplate,
  },
  {
    number: '02',
    label: 'API',
    detail: 'Node.js',
    icon: ServerCog,
  },
  {
    number: '03',
    label: 'Database',
    detail: 'SQL',
    icon: Database,
  },
]

export const services = [
  {
    number: '01',
    title: 'Frontend Development',
    description:
      'Responsive, accessible interfaces built with a focus on clarity, usability and thoughtful interaction.',
  },
  {
    number: '02',
    title: 'Full-Stack Applications',
    description:
      'Complete web experiences that connect polished user interfaces with dependable application logic.',
  },
  {
    number: '03',
    title: 'API & Backend Systems',
    description:
      'Structured APIs and backend foundations designed for maintainability, validation and future growth.',
  },
]

export const processSteps = [
  { number: '01', title: 'Discovery', detail: 'Understand the goal' },
  { number: '02', title: 'Planning', detail: 'Define the scope' },
  { number: '03', title: 'Design', detail: 'Shape the experience' },
  { number: '04', title: 'Development', detail: 'Build the system' },
  { number: '05', title: 'Testing', detail: 'Refine and verify' },
  { number: '06', title: 'Deployment', detail: 'Launch responsibly' },
]
