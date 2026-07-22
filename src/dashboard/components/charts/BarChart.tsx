import { motion } from 'framer-motion'

interface Point {
  label: string
  value: number
}

interface Props {
  data: Point[]
  id: string
}

/** Animated rounded bars that grow from the baseline into view. */
export default function BarChart({ data, id }: Props) {
  const w = 520
  const h = 220
  const padTop = 18
  const padBottom = 28
  const innerH = h - padTop - padBottom
  const max = Math.max(...data.map((d) => d.value)) * 1.1
  const slot = w / data.length
  const barW = Math.min(38, slot * 0.5)
  const grid = [0.25, 0.5, 0.75, 1].map((f) => padTop + innerH * f)

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
      <defs>
        <linearGradient id={`bar-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="55%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>

      {grid.map((y, i) => (
        <line
          key={i}
          x1={0}
          x2={w}
          y1={y}
          y2={y}
          stroke="rgba(255,255,255,0.06)"
        />
      ))}

      {data.map((d, i) => {
        const barH = (d.value / max) * innerH
        const x = i * slot + slot / 2 - barW / 2
        const y = padTop + innerH - barH
        return (
          <g key={d.label}>
            <motion.rect
              x={x}
              width={barW}
              rx={7}
              fill={`url(#bar-${id})`}
              initial={{ height: 0, y: padTop + innerH }}
              whileInView={{ height: barH, y }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: i * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <text
              x={i * slot + slot / 2}
              y={h - 8}
              textAnchor="middle"
              className="fill-slate-500 text-[10px]"
            >
              {d.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
