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

/** Animated smooth line chart with glowing nodes. */
export default function LineChart({ data, id, unit = '' }: Props) {
  const w = 520
  const h = 220
  const padX = 12
  const padTop = 18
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

  // Catmull-Rom → cubic bézier for a smooth curve.
  let line = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i === 0 ? 0 : i - 1]
    const [x1, y1] = pts[i]
    const [x2, y2] = pts[i + 1]
    const [x3, y3] = pts[i + 2 < pts.length ? i + 2 : pts.length - 1]
    const c1x = x1 + (x2 - x0) / 6
    const c1y = y1 + (y2 - y0) / 6
    const c2x = x2 - (x3 - x1) / 6
    const c2y = y2 - (y3 - y1) / 6
    line += ` C${c1x},${c1y} ${c2x},${c2y} ${x2},${y2}`
  }
  const grid = [0.25, 0.5, 0.75, 1].map((f) => padTop + innerH * f)

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
      <defs>
        <linearGradient id={`line-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="50%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
        <filter id={`glow-${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {grid.map((y, i) => (
        <line
          key={i}
          x1={padX}
          x2={w - padX}
          y1={y}
          y2={y}
          stroke="rgba(255,255,255,0.06)"
        />
      ))}

      <motion.path
        d={line}
        fill="none"
        stroke={`url(#line-${id})`}
        strokeWidth={3}
        strokeLinecap="round"
        filter={`url(#glow-${id})`}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      />

      {pts.map(([x, y], i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.5 + i * 0.12 }}
        >
          <circle cx={x} cy={y} r={5} fill="#22d3ee" opacity={0.25} />
          <circle
            cx={x}
            cy={y}
            r={3}
            fill="#0a0a0f"
            stroke="#60a5fa"
            strokeWidth={2}
          />
        </motion.g>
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
      <text x={padX} y={padTop - 5} className="fill-slate-500 text-[10px]">
        {max.toFixed(1)}
        {unit}
      </text>
    </svg>
  )
}
