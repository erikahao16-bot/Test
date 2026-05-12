import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import SmartNudge from '../SmartNudge'
import { Insight } from '../../data/triggers'

const TEAM_MEMBERS = [
  { name: 'Sarah Chen',   role: 'CFO',         initials: 'SC', color: 'bg-blue-500' },
  { name: 'James Park',   role: 'CEO',         initials: 'JP', color: 'bg-violet-500' },
  { name: 'Priya Nair',   role: 'Engineering', initials: 'PN', color: 'bg-emerald-500' },
  { name: 'Tom Walsh',    role: 'Engineering', initials: 'TW', color: 'bg-amber-500' },
  { name: 'Lisa Müller',  role: 'Marketing',   initials: 'LM', color: 'bg-rose-500' },
  { name: 'Alex Rivera',  role: 'Sales',       initials: 'AR', color: 'bg-cyan-500' },
  { name: 'Jordan Kim',   role: 'Operations',  initials: 'JK', color: 'bg-indigo-500' },
  { name: 'Maya Patel',   role: 'Engineering', initials: 'MP', color: 'bg-teal-500' },
  { name: 'Chris Wong',   role: 'Finance',     initials: 'CW', color: 'bg-orange-500' },
  { name: 'Emma Liu',     role: 'Marketing',   initials: 'EL', color: 'bg-pink-500' },
  { name: 'Raj Singh',    role: 'Sales',       initials: 'RS', color: 'bg-lime-600' },
  { name: 'Nat Taylor',   role: 'Design',      initials: 'NT', color: 'bg-sky-500' },
]

interface Props {
  insights: Insight[]
  onInsightClick: (insight: Insight) => void
}

export default function Team({ insights, onInsightClick }: Props) {
  const [dismissedNudges, setDismissedNudges] = useState<string[]>([])
  const pageNudges = insights.filter(
    (i) => i.contextualNudge?.page === 'team' && !dismissedNudges.includes(i.id)
  )

  return (
    <div className="p-8 space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{TEAM_MEMBERS.length} members · 0 cards issued</p>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors">
          <UserPlus size={16} />
          Invite member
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
          <h2 className="font-semibold text-slate-900 text-sm">Team Members</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.name} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors">
              <div className={`w-8 h-8 rounded-full ${member.color} flex items-center justify-center text-white text-xs font-semibold flex-shrink-0`}>
                {member.initials}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">{member.name}</p>
                <p className="text-xs text-slate-500">{member.role}</p>
              </div>
              <span className="text-xs bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full font-medium">
                No card
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
