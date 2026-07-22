// Central sample data for the Nebula AI console.
// All content is realistic — real-looking filenames, model names, and metrics.

import type { ComponentType, SVGProps } from 'react'
import {
  ProjectsIcon,
  DocsIcon,
  AgentsIcon,
  RequestsIcon,
  SuccessIcon,
  PdfIcon,
  WordIcon,
  CsvIcon,
  PptIcon,
  MarkdownIcon,
} from './icons'

type Icon = ComponentType<SVGProps<SVGSVGElement>>

/* ── Top stat cards ──────────────────────────────────────── */
export interface Stat {
  label: string
  value: number
  display: (n: number) => string
  suffix?: string
  trend: number // percent, +/-
  icon: Icon
  accent: string // tailwind gradient stops
  spark: number[]
}

export const stats: Stat[] = [
  {
    label: 'AI Projects',
    value: 48,
    display: (n) => Math.round(n).toString(),
    trend: 12.5,
    icon: ProjectsIcon,
    accent: 'from-violet-500 to-purple-600',
    spark: [22, 26, 25, 30, 34, 33, 40, 44, 48],
  },
  {
    label: 'Uploaded Documents',
    value: 12840,
    display: (n) => Math.round(n).toLocaleString('en-US'),
    trend: 8.2,
    icon: DocsIcon,
    accent: 'from-blue-500 to-indigo-600',
    spark: [8100, 8900, 9600, 10200, 10900, 11400, 12100, 12500, 12840],
  },
  {
    label: 'Active Agents',
    value: 26,
    display: (n) => Math.round(n).toString(),
    trend: 4.0,
    icon: AgentsIcon,
    accent: 'from-cyan-500 to-blue-500',
    spark: [18, 19, 21, 20, 22, 23, 24, 25, 26],
  },
  {
    label: 'API Requests',
    value: 1284000,
    display: (n) => (n / 1_000_000).toFixed(2) + 'M',
    trend: 23.7,
    icon: RequestsIcon,
    accent: 'from-fuchsia-500 to-pink-600',
    spark: [720, 810, 760, 900, 980, 1040, 1120, 1210, 1284].map((v) => v * 1000),
  },
  {
    label: 'Success Rate',
    value: 99.2,
    display: (n) => n.toFixed(1),
    suffix: '%',
    trend: 0.4,
    icon: SuccessIcon,
    accent: 'from-emerald-500 to-teal-500',
    spark: [97.8, 98.1, 98.3, 98.6, 98.7, 98.9, 99.0, 99.1, 99.2],
  },
]

/* ── Knowledge base documents ────────────────────────────── */
export interface Doc {
  name: string
  type: 'PDF' | 'Word' | 'CSV' | 'PowerPoint' | 'Markdown'
  size: string
  status: 'Completed' | 'Processing' | 'Queued'
  chunks: number
  progress: number // 0-100 embedding progress
  synced: boolean
  owner: string // team member who uploaded the doc
  updated: string // relative last-updated timestamp
  icon: Icon
  color: string // icon tile color
}

export const documents: Doc[] = [
  {
    name: 'Q3-Financial-Report-2026.pdf',
    type: 'PDF',
    size: '4.2 MB',
    status: 'Completed',
    chunks: 342,
    progress: 100,
    synced: true,
    owner: 'Priya Nair',
    updated: '2 min ago',
    icon: PdfIcon,
    color: 'text-rose-400 bg-rose-500/10 ring-rose-500/20',
  },
  {
    name: 'Enterprise-Onboarding-Guide.docx',
    type: 'Word',
    size: '1.8 MB',
    status: 'Completed',
    chunks: 128,
    progress: 100,
    synced: true,
    owner: 'Marcus Reed',
    updated: '1 hr ago',
    icon: WordIcon,
    color: 'text-blue-400 bg-blue-500/10 ring-blue-500/20',
  },
  {
    name: 'customer-churn-dataset.csv',
    type: 'CSV',
    size: '9.6 MB',
    status: 'Processing',
    chunks: 512,
    progress: 68,
    synced: false,
    owner: 'Elena Vargas',
    updated: '6 min ago',
    icon: CsvIcon,
    color: 'text-emerald-400 bg-emerald-500/10 ring-emerald-500/20',
  },
  {
    name: 'Series-B-Pitch-Deck.pptx',
    type: 'PowerPoint',
    size: '15.3 MB',
    status: 'Completed',
    chunks: 96,
    progress: 100,
    synced: true,
    owner: 'David Kim',
    updated: '3 hr ago',
    icon: PptIcon,
    color: 'text-orange-400 bg-orange-500/10 ring-orange-500/20',
  },
  {
    name: 'api-reference-v2.md',
    type: 'Markdown',
    size: '284 KB',
    status: 'Completed',
    chunks: 74,
    progress: 100,
    synced: true,
    owner: 'Sofia Alvarez',
    updated: 'Yesterday',
    icon: MarkdownIcon,
    color: 'text-cyan-400 bg-cyan-500/10 ring-cyan-500/20',
  },
  {
    name: 'Security-Compliance-SOC2.pdf',
    type: 'PDF',
    size: '2.1 MB',
    status: 'Queued',
    chunks: 0,
    progress: 0,
    synced: false,
    owner: 'Priya Nair',
    updated: '5 hr ago',
    icon: PdfIcon,
    color: 'text-rose-400 bg-rose-500/10 ring-rose-500/20',
  },
  {
    name: 'Product-Roadmap-H2-2026.pptx',
    type: 'PowerPoint',
    size: '11.7 MB',
    status: 'Completed',
    chunks: 118,
    progress: 100,
    synced: true,
    owner: 'David Kim',
    updated: '2 hr ago',
    icon: PptIcon,
    color: 'text-orange-400 bg-orange-500/10 ring-orange-500/20',
  },
  {
    name: 'model-eval-results.csv',
    type: 'CSV',
    size: '6.4 MB',
    status: 'Processing',
    chunks: 288,
    progress: 41,
    synced: false,
    owner: 'Elena Vargas',
    updated: '18 min ago',
    icon: CsvIcon,
    color: 'text-emerald-400 bg-emerald-500/10 ring-emerald-500/20',
  },
  {
    name: 'Data-Processing-Agreement.docx',
    type: 'Word',
    size: '742 KB',
    status: 'Completed',
    chunks: 64,
    progress: 100,
    synced: true,
    owner: 'Marcus Reed',
    updated: 'Yesterday',
    icon: WordIcon,
    color: 'text-blue-400 bg-blue-500/10 ring-blue-500/20',
  },
]

/* ── AI agents ───────────────────────────────────────────── */
export interface Agent {
  name: string
  role: string
  status: 'Online' | 'Idle' | 'Training'
  model: string
  memory: string
  latency: string
  accuracy: number
  initials: string
  ring: string
}

export const agents: Agent[] = [
  {
    name: 'Customer Support Agent',
    role: 'Tier-1 resolution & routing',
    status: 'Online',
    model: 'Claude Opus 4.8',
    memory: '32K ctx',
    latency: '412 ms',
    accuracy: 98.4,
    initials: 'CS',
    ring: 'from-violet-500 to-purple-600',
  },
  {
    name: 'Sales Agent',
    role: 'Lead qualification & outreach',
    status: 'Online',
    model: 'Claude Sonnet 5',
    memory: '16K ctx',
    latency: '288 ms',
    accuracy: 96.1,
    initials: 'SA',
    ring: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'HR Agent',
    role: 'Policy Q&A & onboarding',
    status: 'Idle',
    model: 'Claude Haiku 4.5',
    memory: '8K ctx',
    latency: '196 ms',
    accuracy: 94.7,
    initials: 'HR',
    ring: 'from-cyan-500 to-blue-500',
  },
  {
    name: 'Research Agent',
    role: 'Multi-source synthesis',
    status: 'Online',
    model: 'Claude Opus 4.8',
    memory: '200K ctx',
    latency: '1.2 s',
    accuracy: 97.9,
    initials: 'RS',
    ring: 'from-fuchsia-500 to-pink-600',
  },
  {
    name: 'Coding Assistant',
    role: 'Codegen, review & tests',
    status: 'Training',
    model: 'Claude Sonnet 5',
    memory: '128K ctx',
    latency: '640 ms',
    accuracy: 95.3,
    initials: 'CA',
    ring: 'from-emerald-500 to-teal-500',
  },
]

/* ── Analytics chart series ──────────────────────────────── */
export const apiUsage = [
  { label: 'Mon', value: 142 },
  { label: 'Tue', value: 168 },
  { label: 'Wed', value: 155 },
  { label: 'Thu', value: 201 },
  { label: 'Fri', value: 238 },
  { label: 'Sat', value: 176 },
  { label: 'Sun', value: 214 },
]

export const embeddingGrowth = [
  { label: 'Feb', value: 1.2 },
  { label: 'Mar', value: 1.9 },
  { label: 'Apr', value: 2.6 },
  { label: 'May', value: 3.4 },
  { label: 'Jun', value: 4.8 },
  { label: 'Jul', value: 6.3 },
]

export const documentsUploaded = [
  { label: 'W1', value: 820 },
  { label: 'W2', value: 1140 },
  { label: 'W3', value: 960 },
  { label: 'W4', value: 1480 },
  { label: 'W5', value: 1320 },
  { label: 'W6', value: 1760 },
]

export const agentPerformance = [
  { label: 'Support', value: 98 },
  { label: 'Sales', value: 96 },
  { label: 'HR', value: 95 },
  { label: 'Research', value: 98 },
  { label: 'Coding', value: 95 },
]

/* ── Activity timeline ───────────────────────────────────── */
export interface Activity {
  title: string
  detail: string
  time: string
  kind: 'upload' | 'embedding' | 'agent' | 'workflow' | 'database'
}

export const activity: Activity[] = [
  {
    title: 'Document uploaded',
    detail: 'Q3-Financial-Report-2026.pdf · 4.2 MB',
    time: '2 min ago',
    kind: 'upload',
  },
  {
    title: 'Embedding completed',
    detail: '342 chunks vectorized · text-embedding-3-large',
    time: '4 min ago',
    kind: 'embedding',
  },
  {
    title: 'Agent answered question',
    detail: 'Support Agent resolved ticket #48213 in 1.4s',
    time: '11 min ago',
    kind: 'agent',
  },
  {
    title: 'Workflow executed',
    detail: '“Weekly digest” ran across 6 sources',
    time: '38 min ago',
    kind: 'workflow',
  },
  {
    title: 'Database synced',
    detail: 'Pinecone index nebula-prod · 12,840 vectors',
    time: '1 hr ago',
    kind: 'database',
  },
]
