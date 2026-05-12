import { ArrowUpRight } from 'lucide-react'
import HealthScoreCard from '../HealthScoreCard'
import { Insight } from '../../data/triggers'

const STAT_CARDS = [
  { label: 'Monthly Transfer Volume', value: '$220,000', sub: '+18% vs last month', subColor: 'text-emerald-500' },
  { label: 'Active Currencies',       value: '3',        sub: 'USD · GBP · EUR',   subColor: 'text-slate-400' },
  { label: 'Team Members',            value: '12',       sub: 'Active users',       subColor: 'text-slate-400' },
  { label: 'Cards Issued',            value: '0',        sub: 'of 12 employees',    subColor: 'text-red-500', valueColor: 'text-red-600' },
]

const TRANSFERS = [
  { from: 'USD', to: 'GBP', amount: '$47,000', date: 'Apr 28', rate: '0.7814' },
  { from: 'USD', to: 'EUR', amount: '$23,400', date: 'Apr 22', rate: '0.9241' },
  { from: 'USD', to: 'SGD', amount: '$8,200',  date: 'Apr 15', rate: '1.3412' },
  { from: 'USD', to: 'GBP', amount: '$31,000', date: 'Apr 8',  rate: '0.7829' },
  { from: 'USD', to: 'EUR', amount: '$19,800', date: 'Mar 29', rate: '0.9188' },
]

interface Props {
  insights: Insight[]
  onInsightClick: (insight: Insight) => void
}

export default function Dashboard({ insights, onInsightClick }: Props) {
  return (
    <div className="p-8 space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {STAT_CARDS.map((card) => (
          <div key={card.label} className="bg-white rounded-xl border border-slate-200 shadow-sm px-5 py-4">
            <p className="text-xs text-slate-500 font-medium">{card.label}</p>
            <p className={`text-2xl font-bold mt-1 ${card.valueColor ?? 'text-slate-900'}`}>{card.value}</p>
            <p className={`text-xs mt-1 ${card.subColor}`}>{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-6">
        <div className="col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 text-sm">Recent Transfers</h2>
            <button className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 transition-colors">
              View all <ArrowUpRight size={12} />
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left text-xs font-medium text-slate-500 px-5 py-2.5">Pair</th>
                <th className="text-right text-xs font-medium text-slate-500 px-5 py-2.5">Amount</th>
                <th className="text-right text-xs font-medium text-slate-500 px-5 py-2.5">Rate</th>
                <th className="text-right text-xs font-medium text-slate-500 px-5 py-2.5">Date</th>
                <th className="text-right text-xs font-medium text-slate-500 px-5 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TRANSFERS.map((t, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5 text-sm font-medium text-slate-800">{t.from} → {t.to}</td>
                  <td className="px-5 py-3.5 text-right text-sm font-semibold text-slate-900">{t.amount}</td>
                  <td className="px-5 py-3.5 text-right text-sm text-slate-500">{t.rate}</td>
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

        <div className="col-span-2">
          <HealthScoreCard insights={insights} onInsightClick={onInsightClick} />
        </div>
      </div>
    </div>
  )
}
