import { Settings2, ShieldCheck, Sparkles } from 'lucide-react'

const preferences = [
  { label: 'Auto-scan uploads', value: 'Enabled' },
  { label: 'Executive summaries', value: 'Daily' },
  { label: 'Notifications', value: 'Priority only' },
]

export function SettingsPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <Settings2 className="h-4 w-4" />
          <p className="text-sm font-semibold">Preferences</p>
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-white">Tailor the legal operating system to your team.</h2>
        <div className="mt-6 space-y-3">
          {preferences.map((item) => (
            <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
              <span className="text-slate-300">{item.label}</span>
              <span className="text-fuchsia-200">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <ShieldCheck className="h-4 w-4" />
          <p className="text-sm font-semibold">Security posture</p>
        </div>
        <div className="mt-4 rounded-[24px] border border-fuchsia-500/20 bg-fuchsia-500/10 p-4">
          <div className="flex items-center gap-2 text-fuchsia-200">
            <Sparkles className="h-4 w-4" />
            SSO and audit logs are enabled.
          </div>
          <p className="mt-2 text-sm text-slate-400">Your workspace is protected by enterprise-grade controls and role-based access.</p>
        </div>
      </div>
    </div>
  )
}
