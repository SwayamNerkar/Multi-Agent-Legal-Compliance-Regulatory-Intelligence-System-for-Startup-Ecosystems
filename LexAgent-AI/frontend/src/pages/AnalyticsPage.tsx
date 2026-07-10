import { BarChart3, TrendingUp } from 'lucide-react'
import { MetricChart } from '../components/MetricChart'

const analytics = [
  { label: 'Contracts reviewed', value: '128' },
  { label: 'High-risk flags', value: '9' },
  { label: 'Tasks completed', value: '41' },
]

export function AnalyticsPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <BarChart3 className="h-4 w-4" />
          <p className="text-sm font-semibold">Analytics</p>
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-white">Performance signals from your legal operations.</h2>
        <div className="mt-6">
          <MetricChart />
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <TrendingUp className="h-4 w-4" />
          <p className="text-sm font-semibold">Snapshot</p>
        </div>
        <div className="mt-4 space-y-3">
          {analytics.map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400">{item.label}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
