import { motion } from 'framer-motion'

interface Point {
  label: string
  value: number
}

interface Props {
  data: Point[]
  id: string
  unit?: string
}

/**
 * Animated gradient area chart with a drawn stroke and a soft grid.
 * Pure SVG — scales to its container via viewBox.
 */
export default function AreaChart({ data, id, unit = '' }: Props) {
  const w = 520
  const h = 220
  const padX = 8
  const padTop = 16
  const padBottom = 28
  const max = Math.max(...data.map((d) => d.value)) * 1.15
  const innerW = w - padX * 2
  const innerH = h - padTop - padBottom
  const step = innerW / (data.length - 1)

  const pts = data.map((d, i) => {
    const x = padX + i * step
    const y = padTop + innerH - (d.value / max) * innerH
    return [x, y] as const
  })
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')
  const area = `${line} L${pts[pts.length - 1][0]},${padTop + innerH} L${pts[0][0]},${padTop + innerH} Z`
  const grid = [0.25, 0.5, 0.75, 1].map((f) => padTop + innerH * f)

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
      <defs>
        <linearGradient id={`area-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`area-stroke-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="55%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>

      {grid.map((y, i) => (
        <line
          key={i}
          x1={padX}
          x2={w - padX}
          y1={y}
          y2={y}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={1}
        />
      ))}

      <motion.path
        d={area}
        fill={`url(#area-${id})`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke={`url(#area-stroke-${id})`}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />

      {pts.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r={3.5}
          fill="#0a0a0f"
          stroke="#38bdf8"
          strokeWidth={2}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.6 + i * 0.08 }}
        />
      ))}

      {data.map((d, i) => (
        <text
          key={d.label}
          x={padX + i * step}
          y={h - 8}
          textAnchor="middle"
          className="fill-slate-500 text-[10px]"
        >
          {d.label}
        </text>
      ))}
      <text x={padX} y={padTop - 4} className="fill-slate-500 text-[10px]">
        {Math.round(max)}
        {unit}
      </text>
    </svg>
  )
}
