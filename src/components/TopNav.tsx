import { useLocation } from 'react-router-dom'
import { Bell } from 'lucide-react'

const TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/transfers': 'Transfers',
  '/accounts': 'Accounts',
  '/team': 'Team',
  '/cards': 'Cards',
  '/payments': 'Payments',
}

export default function TopNav() {
  const { pathname } = useLocation()
  const title = TITLES[pathname] ?? 'Dashboard'
  return (
    <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 flex-shrink-0">
      <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors">
          <Bell size={18} className="text-slate-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-semibold">
          SC
        </div>
      </div>
    </div>
  )
}
