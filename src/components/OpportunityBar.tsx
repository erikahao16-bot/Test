import { Lightbulb, X } from 'lucide-react'
import { Insight } from '../data/triggers'

interface Props {
  insight: Insight | null
  onCtaClick: (insight: Insight) => void
  onDismiss: () => void
}

export default function OpportunityBar({ insight, onCtaClick, onDismiss }: Props) {
  if (!insight) return null
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 border-b border-slate-200 px-8 py-3 flex items-center gap-3 flex-shrink-0">
      <Lightbulb size={16} className="text-amber-500 flex-shrink-0" />
      <p className="text-sm text-slate-700 flex-1 leading-snug">
        {insight.opportunityBarHeadline}
      </p>
      <button
        onClick={() => onCtaClick(insight)}
        className="text-sm font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap transition-colors"
      >
        {insight.opportunityBarCta}
      </button>
      <button
        onClick={onDismiss}
        className="p-1 rounded hover:bg-slate-200 transition-colors ml-1"
        aria-label="Dismiss"
      >
        <X size={14} className="text-slate-400" />
      </button>
    </div>
  )
}
