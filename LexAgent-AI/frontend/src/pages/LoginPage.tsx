import { ArrowRight, Lock, Mail, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export function LoginPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(167,139,250,0.24),_transparent_30%),linear-gradient(135deg,#050816_0%,#0d1328_40%,#050816_100%)] px-4 py-8 text-slate-100">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[36px] border border-white/10 bg-slate-950/70 shadow-[0_20px_100px_rgba(15,23,42,0.45)] backdrop-blur-xl lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col justify-between bg-gradient-to-br from-fuchsia-500/20 via-violet-500/10 to-slate-900 p-8">
          <div>
            <div className="inline-flex rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-500 p-2 text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h1 className="mt-6 text-3xl font-semibold text-white">Secure your next launch.</h1>
            <p className="mt-3 text-sm text-slate-400">
              Monitor obligations, review AI-generated legal summaries, and keep every compliance decision audit-ready.
            </p>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-300">
            <p className="font-semibold text-white">Why founders love it</p>
            <ul className="mt-3 space-y-2 text-slate-400">
              <li>• Instant policy gap detection</li>
              <li>• Investor-grade risk reports</li>
              <li>• Calm, unified legal workspace</li>
            </ul>
          </div>
        </div>

        <div className="p-8">
          <p className="text-sm text-slate-400">Welcome back</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Sign in to LexAgent AI</h2>
          <div className="mt-6 space-y-3">
            <label className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
              <span className="mb-1 flex items-center gap-2 text-slate-400"><Mail className="h-4 w-4" /> Email</span>
              <input className="w-full bg-transparent text-white outline-none" placeholder="founder@startup.com" />
            </label>
            <label className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
              <span className="mb-1 flex items-center gap-2 text-slate-400"><Lock className="h-4 w-4" /> Password</span>
              <input type="password" className="w-full bg-transparent text-white outline-none" placeholder="••••••••" />
            </label>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-5 py-3 font-semibold text-white"
          >
            Continue <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-6 text-sm text-slate-400">
            Need an account? <Link to="/" className="text-fuchsia-300">Request access</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
