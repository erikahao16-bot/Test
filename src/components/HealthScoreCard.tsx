import { ChevronRight } from 'lucide-react'
import { Insight } from '../data/triggers'

type Status = 'active' | 'improve' | 'missing'

interface Row {
  label: string
  status: Status
  detail: string
  insightId?: string
}

function StatusBadge({ status }: { status: Status }) {
  if (status === 'active')
    return <span className="text-xs font-medium bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">Active</span>
  if (status === 'improve')
    return <span className="text-xs font-medium bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">Could improve</span>
  return <span className="text-xs font-medium bg-red-50 text-red-700 px-2 py-0.5 rounded-full">Not set up</span>
}

interface Props {
  insights: Insight[]
  onInsightClick: (insight: Insight) => void
}

export default function HealthScoreCard({ insights, onInsightClick }: Props) {
  const hasInsight = (id: string) => insights.find((i) => i.id === id)

  const rows: Row[] = [
    {
      label: 'Multi-currency Accounts',
      status: 'active',
      detail: '3 currencies active',
    },
    {
      label: 'FX Rate Optimization',
      status: hasInsight('fx-forwards') ? 'improve' : 'active',
      detail: hasInsight('fx-forwards') ? 'Using spot rates only' : 'Forward contracts active',
      insightId: 'fx-forwards',
    },
    {
      label: 'Payment Acceptance',
      status: hasInsight('payments-upsell') ? 'missing' : 'active',
      detail: hasInsight('payments-upsell') ? 'Using Stripe (higher fees)' : 'Airwallex Payments active',
      insightId: 'payments-upsell',
    },
    {
      label: 'Team Card Coverage',
      status: hasInsight('cards-upsell') ? 'missing' : 'active',
      detail: hasInsight('cards-upsell') ? '0 of 12 employees have cards' : 'Cards issued',
      insightId: 'cards-upsell',
    },
    {
      label: 'Cash Yield',
      status: hasInsight('yield-idle') ? 'improve' : 'active',
      detail: hasInsight('yield-idle') ? '$142K earning 0%' : 'Enrolled in Yield',
      insightId: 'yield-idle',
    },
  ]

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h2 className="font-semibold text-slate-900 text-sm">Financial Efficiency</h2>
        <p className="text-xs text-slate-500 mt-0.5">How well is your money working for you?</p>
      </div>
      <div className="divide-y divide-slate-100">
        {rows.map((row) => {
          const insight = row.insightId ? hasInsight(row.insightId) : undefined
          return (
            <div
              key={row.label}
              onClick={() => insight && onInsightClick(insight)}
              className={`flex items-center gap-3 px-5 py-3.5 ${insight ? 'cursor-pointer hover:bg-slate-50 transition-colors' : ''}`}
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800">{row.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{row.detail}</p>
              </div>
              <StatusBadge status={row.status} />
              {insight && <ChevronRight size={14} className="text-slate-400 flex-shrink-0" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}
