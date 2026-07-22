import { ArrowUp } from '../icons'

interface Props {
  value: number // percent; sign drives up/down
  className?: string
}

/** Small pill showing a period-over-period trend with a directional arrow. */
export default function TrendBadge({ value, className = '' }: Props) {
  const up = value >= 0
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${
        up
          ? 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20'
          : 'bg-rose-500/10 text-rose-400 ring-rose-500/20'
      } ${className}`}
    >
      <ArrowUp
        className={`h-3 w-3 ${up ? '' : 'rotate-180'}`}
        strokeWidth={2.25}
      />
      {Math.abs(value).toFixed(1)}%
    </span>
  )
}
