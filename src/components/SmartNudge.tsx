import { X, ArrowRight } from 'lucide-react'
import { Insight } from '../data/triggers'

interface Props {
  insight: Insight
  onCtaClick: () => void
  onDismiss: () => void
}

const COLOR_MAP: Record<string, { border: string; bg: string; btn: string; badge: string }> = {
  blue: {
    border: 'border-blue-500',
    bg: 'bg-blue-50',
    btn: 'bg-blue-600 hover:bg-blue-700',
    badge: 'bg-blue-100 text-blue-700',
  },
  violet: {
    border: 'border-violet-500',
    bg: 'bg-violet-50',
    btn: 'bg-violet-600 hover:bg-violet-700',
    badge: 'bg-violet-100 text-violet-700',
  },
  emerald: {
    border: 'border-emerald-500',
    bg: 'bg-emerald-50',
    btn: 'bg-emerald-600 hover:bg-emerald-700',
    badge: 'bg-emerald-100 text-emerald-700',
  },
  amber: {
    border: 'border-amber-500',
    bg: 'bg-amber-50',
    btn: 'bg-amber-600 hover:bg-amber-700',
    badge: 'bg-amber-100 text-amber-700',
  },
}

export default function SmartNudge({ insight, onCtaClick, onDismiss }: Props) {
  const nudge = insight.contextualNudge
  if (!nudge) return null
  const c = COLOR_MAP[insight.productColorClass] ?? COLOR_MAP.blue

  return (
    <div className={`rounded-xl border-l-4 ${c.border} ${c.bg} border border-slate-200 shadow-sm p-4 flex gap-4 items-start`}>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.badge}`}>
            {insight.product}
          </span>
        </div>
        <p className="text-sm font-semibold text-slate-900">{nudge.headline}</p>
        <p className="text-sm text-slate-600 mt-1">{nudge.subline}</p>
        <button
          onClick={onCtaClick}
          className={`mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white px-3.5 py-1.5 rounded-lg transition-colors ${c.btn}`}
        >
          {insight.ctaLabel}
          <ArrowRight size={12} />
        </button>
      </div>
      <button
        onClick={onDismiss}
        className="p-1 rounded hover:bg-black/10 transition-colors flex-shrink-0"
        aria-label="Dismiss"
      >
        <X size={14} className="text-slate-500" />
      </button>
    </div>
  )
}
