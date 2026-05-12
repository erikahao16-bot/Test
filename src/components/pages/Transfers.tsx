import { useState } from 'react'
import { Plus } from 'lucide-react'
import SmartNudge from '../SmartNudge'
import { Insight } from '../../data/triggers'

const TRANSFERS = [
  { from: 'USD', to: 'GBP', amount: '$47,000', date: 'Apr 28', ref: 'TF-2847', rate: '0.7814', fee: '$0' },
  { from: 'USD', to: 'EUR', amount: '$23,400', date: 'Apr 22', ref: 'TF-2831', rate: '0.9241', fee: '$0' },
  { from: 'USD', to: 'SGD', amount: '$8,200',  date: 'Apr 15', ref: 'TF-2819', rate: '1.3412', fee: '$0' },
  { from: 'USD', to: 'GBP', amount: '$31,000', date: 'Apr 8',  ref: 'TF-2805', rate: '0.7829', fee: '$0' },
  { from: 'USD', to: 'EUR', amount: '$19,800', date: 'Mar 29', ref: 'TF-2791', rate: '0.9188', fee: '$0' },
  { from: 'USD', to: 'GBP', amount: '$62,000', date: 'Mar 21', ref: 'TF-2778', rate: '0.7801', fee: '$0' },
  { from: 'USD', to: 'EUR', amount: '$18,400', date: 'Mar 14', ref: 'TF-2763', rate: '0.9202', fee: '$0' },
  { from: 'USD', to: 'GBP', amount: '$28,400', date: 'Mar 7',  ref: 'TF-2751', rate: '0.7844', fee: '$0' },
]

interface Props {
  insights: Insight[]
  onInsightClick: (insight: Insight) => void
}

export default function Transfers({ insights, onInsightClick }: Props) {
  const [dismissedNudges, setDismissedNudges] = useState<string[]>([])
  const pageNudges = insights.filter(
    (i) => i.contextualNudge?.page === 'transfers' && !dismissedNudges.includes(i.id)
  )

  return (
    <div className="p-8 space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Total this quarter: <span className="font-semibold text-slate-800">$680,000</span> across 23 transfers
        </p>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors">
          <Plus size={16} />
          New Transfer
        </button>
      </div>

      {pageNudges.map((insight) => (
        <SmartNudge
          key={insight.id}
          insight={insight}
          onCtaClick={() => onInsightClick(insight)}
          onDismiss={() => setDismissedNudges((p) => [...p, insight.id])}
        />
      ))}

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900 text-sm">Transfer History</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left text-xs font-medium text-slate-500 px-5 py-2.5">Reference</th>
              <th className="text-left text-xs font-medium text-slate-500 px-5 py-2.5">Pair</th>
              <th className="text-right text-xs font-medium text-slate-500 px-5 py-2.5">Amount</th>
              <th className="text-right text-xs font-medium text-slate-500 px-5 py-2.5">Rate</th>
              <th className="text-right text-xs font-medium text-slate-500 px-5 py-2.5">Fee</th>
              <th className="text-right text-xs font-medium text-slate-500 px-5 py-2.5">Date</th>
              <th className="text-right text-xs font-medium text-slate-500 px-5 py-2.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {TRANSFERS.map((t, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5 text-xs text-slate-400 font-mono">{t.ref}</td>
                <td className="px-5 py-3.5 text-sm font-medium text-slate-800">{t.from} → {t.to}</td>
                <td className="px-5 py-3.5 text-right text-sm font-semibold text-slate-900">{t.amount}</td>
                <td className="px-5 py-3.5 text-right text-sm text-slate-500">{t.rate}</td>
                <td className="px-5 py-3.5 text-right text-sm text-emerald-600 font-medium">{t.fee}</td>
                <td className="px-5 py-3.5 text-right text-xs text-slate-400">{t.date}</td>
                <td className="px-5 py-3.5 text-right">
                  <span className="text-xs bg-emerald-50 text-emerald-700 font-medium px-2 py-0.5 rounded-full">
                    Completed
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
