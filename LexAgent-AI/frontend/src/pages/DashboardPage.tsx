import { AlertTriangle, CheckCircle2, FileText, ShieldCheck, Sparkles } from 'lucide-react'
import { StatCard } from '../components/StatCard'
import { MetricChart } from '../components/MetricChart'
import { ChatPanel } from '../components/ChatPanel'

const tasks = [
  { title: 'Privacy policy refresh', status: 'Ready for review', color: 'text-emerald-300' },
  { title: 'IP assignment cleanup', status: 'Needs counsel', color: 'text-amber-300' },
  { title: 'Funding newsletter review', status: 'Completed', color: 'text-sky-300' },
]

export function DashboardPage() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Executive overview</p>
              <h2 className="text-2xl font-semibold text-white">Your compliance engine is operating smoothly.</h2>
            </div>
            <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
              Up 12% this month
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <StatCard title="Policy coverage" value="54" detail="Active monitors" icon={ShieldCheck} />
            <StatCard title="Risk reduction" value="82%" detail="Improved in 30 days" icon={CheckCircle2} />
            <StatCard title="Open review items" value="3" detail="Escalated for counsel" icon={AlertTriangle} />
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
          <div className="flex items-center gap-2 text-fuchsia-200">
            <Sparkles className="h-4 w-4" />
            <p className="text-sm font-semibold">AI assistant summary</p>
          </div>
          <p className="mt-4 text-sm text-slate-400">
            The next board packet is ready. Two legal clauses now have a recommended rewrite and one privacy request is pending.
          </p>
          <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-400">Priority deck</p>
            <p className="mt-2 text-lg font-semibold text-white">Series A diligence packet</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Compliance trend</p>
              <h3 className="text-xl font-semibold text-white">Audit readiness score</h3>
            </div>
            <div className="rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-2 text-sm text-fuchsia-200">
              97 / 100
            </div>
          </div>
          <div className="mt-4">
            <MetricChart />
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
            <div className="flex items-center gap-2 text-fuchsia-200">
              <FileText className="h-4 w-4" />
              <p className="text-sm font-semibold">Active tasks</p>
            </div>
            <div className="mt-4 space-y-3">
              {tasks.map((task) => (
                <div key={task.title} className="flex items-center justify-between rounded-2xl bg-white/5 px-3 py-3">
                  <div>
                    <p className="text-sm text-white">{task.title}</p>
                    <p className={`text-xs ${task.color}`}>{task.status}</p>
                  </div>
                  <div className="rounded-full border border-white/10 px-2 py-1 text-xs text-slate-400">Queued</div>
                </div>
              ))}
            </div>
          </div>
          <ChatPanel />
        </div>
      </div>
    </div>
  )
}
