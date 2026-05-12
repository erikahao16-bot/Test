import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import TopNav from './components/TopNav'
import OpportunityBar from './components/OpportunityBar'
import InsightDetailModal from './components/InsightDetailModal'
import Dashboard from './components/pages/Dashboard'
import Transfers from './components/pages/Transfers'
import Team from './components/pages/Team'
import Accounts from './components/pages/Accounts'
import { CUSTOMER } from './data/customer'
import { getActiveInsights, getTopInsight, Insight } from './data/triggers'

const activeInsights = getActiveInsights(CUSTOMER)
const topInsight = getTopInsight(CUSTOMER)

export default function App() {
  const [barDismissed, setBarDismissed] = useState(false)
  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null)

  const barInsight = barDismissed ? null : topInsight

  return (
    <div className="min-h-screen bg-[#F5F7FF] flex">
      <Sidebar />
      <div className="ml-60 flex-1 flex flex-col min-h-screen">
        <TopNav />
        <OpportunityBar
          insight={barInsight}
          onCtaClick={(i) => setSelectedInsight(i)}
          onDismiss={() => setBarDismissed(true)}
        />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Dashboard insights={activeInsights} onInsightClick={setSelectedInsight} />} />
            <Route path="/transfers" element={<Transfers insights={activeInsights} onInsightClick={setSelectedInsight} />} />
            <Route path="/accounts" element={<Accounts insights={activeInsights} onInsightClick={setSelectedInsight} />} />
            <Route path="/team" element={<Team insights={activeInsights} onInsightClick={setSelectedInsight} />} />
            <Route path="/cards" element={<ComingSoon label="Cards" />} />
            <Route path="/payments" element={<ComingSoon label="Payments" />} />
          </Routes>
        </main>
      </div>
      <InsightDetailModal insight={selectedInsight} onClose={() => setSelectedInsight(null)} />
    </div>
  )
}

function ComingSoon({ label }: { label: string }) {
  return (
    <div className="p-8 flex items-center justify-center h-64">
      <div className="text-center">
        <p className="text-2xl font-bold text-slate-300">{label}</p>
        <p className="text-slate-400 text-sm mt-2">Coming soon</p>
      </div>
    </div>
  )
}
