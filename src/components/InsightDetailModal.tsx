import { X, TrendingUp, AlertCircle, CheckCircle, DollarSign } from 'lucide-react'
import { Insight } from '../data/triggers'
import { formatCurrency } from '../utils'

interface Props {
  insight: Insight | null
  onClose: () => void
}

const COLOR_MAP: Record<string, { badge: string; btn: string; savingsBox: string }> = {
  blue: { badge: 'bg-blue-100 text-blue-700', btn: 'bg-blue-600 hover:bg-blue-700', savingsBox: 'bg-emerald-50 border-emerald-200' },
  violet: { badge: 'bg-violet-100 text-violet-700', btn: 'bg-violet-600 hover:bg-violet-700', savingsBox: 'bg-emerald-50 border-emerald-200' },
  emerald: { badge: 'bg-emerald-100 text-emerald-700', btn: 'bg-emerald-600 hover:bg-emerald-700', savingsBox: 'bg-emerald-50 border-emerald-200' },
  amber: { badge: 'bg-amber-100 text-amber-700', btn: 'bg-amber-600 hover:bg-amber-700', savingsBox: 'bg-emerald-50 border-emerald-200' },
}

export default function InsightDetailModal({ insight, onClose }: Props) {
  if (!insight) return null
  const c = COLOR_MAP[insight.productColorClass] ?? COLOR_MAP.blue

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 pt-6 pb-4 flex items-start justify-between border-b border-slate-100">
          <div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.badge}`}>
              {insight.product}
            </span>
            <h2 className="text-lg font-bold text-slate-900 mt-2 leading-snug">
              {insight.insightTitle}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors ml-4 flex-shrink-0"
          >
            <X size={18} className="text-slate-500" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <TrendingUp size={15} className="text-slate-500" />
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Your situation</h3>
            </div>
            <ul className="space-y-1.5">
              {insight.yourSituationPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-red-50 border border-red-100 p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <AlertCircle size={14} className="text-red-500" />
              <h3 className="text-xs font-semibold uppercase tracking-wide text-red-600">What this is costing you</h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{insight.theGap}</p>
          </div>

          <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <CheckCircle size={14} className="text-blue-500" />
              <h3 className="text-xs font-semibold uppercase tracking-wide text-blue-600">How Airwallex helps</h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{insight.howAirwallexHelps}</p>
          </div>

          <div className={`rounded-xl border ${c.savingsBox} p-4 flex items-center gap-4`}>
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <DollarSign size={18} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-700">
                {formatCurrency(insight.estimatedAnnualSavings)}<span className="text-base font-semibold">/yr</span>
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{insight.estimatedSavingsLabel}</p>
            </div>
          </div>
        </div>

        <div className="px-6 pb-6">
          <button
            className={`w-full py-3 rounded-xl text-white font-semibold text-sm transition-colors ${c.btn}`}
          >
            {insight.ctaLabel}
          </button>
          <p className="text-center mt-3 text-xs text-slate-500 hover:text-slate-700 cursor-pointer transition-colors">
            Learn more about {insight.product}
          </p>
        </div>
      </div>
    </div>
  )
}
