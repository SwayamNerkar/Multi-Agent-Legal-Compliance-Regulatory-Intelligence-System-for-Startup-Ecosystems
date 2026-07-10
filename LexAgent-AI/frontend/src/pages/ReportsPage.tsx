import { FileBarChart2, TrendingUp } from 'lucide-react'
import { MetricChart } from '../components/MetricChart'

const reports = [
  { title: 'Board readiness', status: 'Approved', detail: '3 actions completed' },
  { title: 'Investor diligence', status: 'In review', detail: '2 pending legal notes' },
  { title: 'Privacy audit', status: 'Ready', detail: 'All controls mapped' },
]

export function ReportsPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <FileBarChart2 className="h-4 w-4" />
          <p className="text-sm font-semibold">Reports</p>
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-white">Executive reports that look board-ready on day one.</h2>
        <div className="mt-6">
          <MetricChart />
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <TrendingUp className="h-4 w-4" />
          <p className="text-sm font-semibold">Recent reports</p>
        </div>
        <div className="mt-4 space-y-3">
          {reports.map((report) => (
            <div key={report.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <p className="text-white">{report.title}</p>
                <span className="text-sm text-fuchsia-300">{report.status}</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">{report.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
