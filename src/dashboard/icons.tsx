import type { SVGProps } from 'react'

/**
 * Hand-written inline SVG icons for the Nebula console.
 * No icon library (project constraint) — every glyph lives here.
 * `base` supplies the shared viewBox + stroke defaults; callers pass
 * className (sizing + text color) via SVGProps.
 */
function base(props: SVGProps<SVGSVGElement>) {
  return {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...props,
  }
}

/* ── Brand mark ──────────────────────────────────────────── */
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32">
          <stop stopColor="#a78bfa" />
          <stop offset="0.5" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#logo-grad)" />
      <path
        d="M16 8.5c-1.2 3-2.5 4.3-5.5 5.5 3 1.2 4.3 2.5 5.5 5.5 1.2-3 2.5-4.3 5.5-5.5-3-1.2-4.3-2.5-5.5-5.5Z"
        fill="white"
      />
      <circle cx="21.5" cy="20.5" r="1.6" fill="white" opacity="0.9" />
    </svg>
  )
}

/* ── Navigation ──────────────────────────────────────────── */
export function DashboardIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="3" width="7" height="9" rx="2" />
      <rect x="14" y="3" width="7" height="5" rx="2" />
      <rect x="14" y="12" width="7" height="9" rx="2" />
      <rect x="3" y="16" width="7" height="5" rx="2" />
    </svg>
  )
}
export function ProjectsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M12 2.5 3.5 7v10L12 21.5 20.5 17V7L12 2.5Z" />
      <path d="M3.5 7 12 11.5 20.5 7M12 21.5V11.5" />
    </svg>
  )
}
export function KnowledgeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M4 5.5A2 2 0 0 1 6 3.5h5v15H6a2 2 0 0 0-2 2V5.5Z" />
      <path d="M20 5.5a2 2 0 0 0-2-2h-5v15h5a2 2 0 0 1 2 2V5.5Z" />
    </svg>
  )
}
export function DocsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5M8.5 13h7M8.5 17h7M8.5 9h2" />
    </svg>
  )
}
export function AgentsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="7" width="16" height="12" rx="3" />
      <path d="M12 7V4M8.5 3.5h7" />
      <circle cx="9" cy="13" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13" r="1.2" fill="currentColor" stroke="none" />
      <path d="M2 12v3M22 12v3" />
    </svg>
  )
}
export function AnalyticsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16l3.5-4 3 2.5L20 8" />
    </svg>
  )
}
export function SettingsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" />
    </svg>
  )
}

/* ── Stat glyphs ─────────────────────────────────────────── */
export function RequestsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M13 2 4.5 13H11l-1 9 8.5-11H12l1-9Z" />
    </svg>
  )
}
export function SuccessIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5L16 9" />
    </svg>
  )
}

/* ── Topbar ──────────────────────────────────────────────── */
export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  )
}
export function BellIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.7 21a2 2 0 0 1-3.4 0" />
    </svg>
  )
}
export function ChevronDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
export function ChevronUpDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="m8 9 4-4 4 4M8 15l4 4 4-4" />
    </svg>
  )
}
export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}
export function ArrowUp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  )
}

/* ── File types ──────────────────────────────────────────── */
function fileBase(props: SVGProps<SVGSVGElement>) {
  return base({ strokeWidth: 1.6, ...props })
}
export function PdfIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...fileBase(props)}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="M8.5 17v-3.5h1.2a1 1 0 0 1 0 2H8.5M13 17v-3.5h1.6M13 15.4h1.3" />
    </svg>
  )
}
export function WordIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...fileBase(props)}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="m8 13.5.9 3.5 1.1-2.6L11 17l.9-3.5" />
    </svg>
  )
}
export function CsvIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...fileBase(props)}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="M8 13h8M8 15.5h8M11 13v4.5M14 13v4.5" />
    </svg>
  )
}
export function PptIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...fileBase(props)}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="M8.5 17v-3.5h1.5a1 1 0 0 1 0 2H8.5M13.2 14.8h2.3" />
    </svg>
  )
}
export function MarkdownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...fileBase(props)}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="M7.8 17v-3.5l1.4 1.7 1.4-1.7V17M14.3 13.5V17M13 15.7l1.3 1.3 1.3-1.3" />
    </svg>
  )
}

/* ── Timeline ────────────────────────────────────────────── */
export function UploadIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
      <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" />
    </svg>
  )
}
export function SparkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M12 3c-.9 3.5-2 4.6-5.5 5.5C10 9.4 11.1 10.5 12 14c.9-3.5 2-4.6 5.5-5.5C14 7.6 12.9 6.5 12 3Z" />
      <path d="M18.5 14.5c-.4 1.5-.9 2-2.5 2.4 1.6.4 2.1.9 2.5 2.4.4-1.5.9-2 2.5-2.4-1.6-.4-2.1-.9-2.5-2.4Z" />
    </svg>
  )
}
export function ChatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9Z" />
      <path d="M9 10h6M9 13h4" />
    </svg>
  )
}
export function WorkflowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="3" width="6" height="6" rx="2" />
      <rect x="15" y="15" width="6" height="6" rx="2" />
      <path d="M9 6h4a3 3 0 0 1 3 3v6" />
    </svg>
  )
}
export function DatabaseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
      <path d="M5 5.5v13c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-13" />
      <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
    </svg>
  )
}

/* ── Quick actions ───────────────────────────────────────── */
export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}
export function BrainIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M9 4a2.5 2.5 0 0 0-2.5 2.5A2.5 2.5 0 0 0 5 11a2.5 2.5 0 0 0 1.5 4.5A2.5 2.5 0 0 0 9 20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z" />
      <path d="M15 4a2.5 2.5 0 0 1 2.5 2.5A2.5 2.5 0 0 1 19 11a2.5 2.5 0 0 1-1.5 4.5A2.5 2.5 0 0 1 15 20a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
    </svg>
  )
}
export function RocketIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base(props)}>
      <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 11a12 12 0 0 1 8-8c2 0 3 1 3 3a12 12 0 0 1-8 8l-3-3Z" />
      <circle cx="14.5" cy="9.5" r="1.4" />
      <path d="M9 11l-3 1 2 2 1-3Z" />
    </svg>
  )
}
