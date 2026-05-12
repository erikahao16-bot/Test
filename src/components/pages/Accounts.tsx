import { useState } from 'react'
import { PlusCircle } from 'lucide-react'
import SmartNudge from '../SmartNudge'
import { Insight } from '../../data/triggers'

const ACCOUNTS = [
  { flag: '🇺🇸', currency: 'USD', name: 'US Dollar',        balance: '$142,000', idle: true,  idleDays: 38 },
  { flag: '🇬🇧', currency: 'GBP', name: 'British Pound',    balance: '£48,200',  idle: false },
  { flag: '🇪🇺', currency: 'EUR', name: 'Euro',              balance: '€31,500',  idle: false },
  { flag: '🇸🇬', currency: 'SGD', name: 'Singapore Dollar', balance: 'S$12,400', idle: false },
]

interface Props {
  insights: Insight[]
  onInsightClick: (insight: Insight) => void
}

export default function Accounts({ insights, onInsightClick }: Props) {
  const [dismissedNudges, setDismissedNudges] = useState<string[]>([])
  const pageNudges = insights.filter(
    (i) => i.contextualNudge?.page === 'accounts' && !dismissedNudges.includes(i.id)
  )

  return (
    <div className="p-8 space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">4 currency accounts · 1 balance alert</p>
        <button className="flex items-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors">
          <PlusCircle size={16} />
          Add currency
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
          <h2 className="font-semibold text-slate-900 text-sm">Currency Accounts</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {ACCOUNTS.map((acct) => (
            <div key={acct.currency} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xl flex-shrink-0">
                {acct.flag}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">{acct.currency}</p>
                <p className="text-xs text-slate-500">{acct.name}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900">{acct.balance}</p>
                {acct.idle && (
                  <span className="text-xs bg-amber-50 text-amber-700 font-medium px-2 py-0.5 rounded-full">
                    Idle {acct.idleDays} days
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
