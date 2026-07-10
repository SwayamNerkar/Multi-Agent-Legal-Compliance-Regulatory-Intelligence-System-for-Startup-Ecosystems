import { motion } from 'framer-motion'
import { ArrowRight, Bot, ShieldCheck, Sparkles, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Multi-agent compliance',
    text: 'Legal, privacy, and security agents review every document before launch.',
    icon: ShieldCheck,
  },
  {
    title: 'Instant investigation',
    text: 'Surface obligations, risk clauses, and approvals in seconds.',
    icon: Bot,
  },
  {
    title: 'Board-ready reporting',
    text: 'Generate polished audit trails for founders, counsel, and investors.',
    icon: Workflow,
  },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(167,139,250,0.24),_transparent_30%),linear-gradient(135deg,#050816_0%,#0d1328_40%,#050816_100%)] text-slate-100">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-500 p-2">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">LexAgent AI</p>
            <p className="text-xs text-slate-400">Premium legal compliance OS</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200">
            Sign in
          </Link>
          <Link to="/dashboard" className="rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white">
            Open app
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-16 lg:px-8">
        <section className="grid items-center gap-8 rounded-[36px] border border-white/10 bg-slate-950/60 p-8 shadow-[0_20px_100px_rgba(15,23,42,0.45)] backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-1 text-sm text-fuchsia-200">
              <Sparkles className="h-4 w-4" />
              Trusted by modern startup legal teams
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Navigate compliance with a team of AI legal agents.
            </motion.h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-400">
              LexAgent AI turns startup legal work into a calm, high-velocity operating system for contracts, policies, reports, and risk review.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-5 py-3 font-semibold text-white">
                Explore platform <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="rounded-full border border-white/10 px-5 py-3 text-sm text-slate-200">
                Schedule demo
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <div className="rounded-[24px] border border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-500/20 via-violet-500/10 to-slate-900 p-4">
              <div className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Risk posture</p>
                    <p className="text-3xl font-semibold text-white">97%</p>
                  </div>
                  <div className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-300">Stable</div>
                </div>
                <div className="mt-4 space-y-3">
                  {["IP review", "Data privacy", "Investor docs"].map((item) => (
                    <div key={item} className="flex items-center justify-between rounded-2xl bg-white/5 px-3 py-3 text-sm text-slate-300">
                      <span>{item}</span>
                      <span className="text-fuchsia-200">Monitored</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {features.map(({ title, text, icon: Icon }) => (
            <motion.article
              key={title}
              whileHover={{ y: -4, scale: 1.01 }}
              className="rounded-[24px] border border-white/10 bg-slate-950/70 p-5 backdrop-blur"
            >
              <div className="inline-flex rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-500 p-2 text-white">
                <Icon className="h-4 w-4" />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-white">{title}</h2>
              <p className="mt-2 text-sm text-slate-400">{text}</p>
            </motion.article>
          ))}
        </section>
      </main>
    </div>
  )
}
