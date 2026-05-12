import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, ArrowLeftRight, Wallet, Users, CreditCard, Zap
} from 'lucide-react'

interface NavItem {
  label: string
  to: string
  icon: React.ReactNode
  disabled?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: <LayoutDashboard size={18} /> },
  { label: 'Transfers', to: '/transfers', icon: <ArrowLeftRight size={18} /> },
  { label: 'Accounts', to: '/accounts', icon: <Wallet size={18} /> },
  { label: 'Team', to: '/team', icon: <Users size={18} /> },
  { label: 'Cards', to: '/cards', icon: <CreditCard size={18} />, disabled: true },
  { label: 'Payments', to: '/payments', icon: <Zap size={18} />, disabled: true },
]

export default function Sidebar() {
  return (
    <div className="fixed top-0 left-0 h-full w-60 bg-[#0F1B3D] flex flex-col z-20">
      <div className="px-6 py-5 flex items-center gap-2.5">
        <div className="w-7 h-7 bg-blue-500 rounded flex items-center justify-center">
          <span className="text-white font-bold text-xs">AW</span>
        </div>
        <span className="text-white font-semibold text-lg tracking-tight">airwallex</span>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-0.5">
        {NAV_ITEMS.map((item) =>
          item.disabled ? (
            <div
              key={item.label}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 cursor-not-allowed"
            >
              <span className="text-slate-600">{item.icon}</span>
              <span className="text-sm font-medium text-slate-500">{item.label}</span>
              <span className="ml-auto text-[10px] bg-slate-700 text-slate-400 px-1.5 py-0.5 rounded-full">
                Soon
              </span>
            </div>
          ) : (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600/20 text-white border-l-2 border-blue-400 pl-[10px]'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          )
        )}
      </nav>

      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-semibold">
            SC
          </div>
          <div>
            <p className="text-white text-xs font-medium">Sarah Chen</p>
            <p className="text-slate-400 text-xs">TechFlow Ltd</p>
          </div>
        </div>
      </div>
    </div>
  )
}
