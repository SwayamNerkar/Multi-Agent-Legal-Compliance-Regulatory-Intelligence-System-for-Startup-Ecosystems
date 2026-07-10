import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  BarChart3,
  Bot,
  FileUp,
  LayoutDashboard,
  Menu,
  NotebookPen,
  Settings,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/assistant', label: 'AI Assistant', icon: Bot },
  { to: '/upload', label: 'Upload Document', icon: FileUp },
  { to: '/reports', label: 'Reports', icon: NotebookPen },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const currentLabel =
    navItems.find((item) => item.to === location.pathname)?.label ?? 'LexAgent AI'

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(167,139,250,0.24),_transparent_30%),linear-gradient(135deg,#050816_0%,#0d1328_40%,#050816_100%)] text-slate-100">
      <div className="mx-auto flex max-w-7xl gap-4 px-3 py-3 md:px-6 md:py-6">
        <aside className="hidden w-72 shrink-0 rounded-[28px] border border-white/10 bg-slate-950/70 p-5 shadow-[0_20px_80px_rgba(15,23,42,0.45)] backdrop-blur-xl md:flex md:flex-col">
          <div className="flex items-center gap-3 rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-3">
            <div className="rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-500 p-2">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">LexAgent AI</p>
              <p className="text-xs text-slate-400">Legal compliance OS</p>
            </div>
          </div>

          <nav className="mt-8 space-y-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition ${
                    isActive
                      ? 'bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto rounded-[24px] border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-violet-500/20 p-2 text-violet-300">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">AI coverage active</p>
                <p className="text-xs text-slate-400">54 policies monitored</p>
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="rounded-[28px] border border-white/10 bg-slate-950/70 px-4 py-3 shadow-[0_20px_80px_rgba(15,23,42,0.3)] backdrop-blur-xl md:px-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  className="rounded-2xl border border-white/10 bg-white/5 p-2 md:hidden"
                  onClick={() => setMobileOpen((open) => !open)}
                  aria-label="Toggle navigation"
                >
                  {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
                <div>
                  <p className="text-sm text-slate-400">Workspace</p>
                  <h1 className="text-lg font-semibold text-white">{currentLabel}</h1>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 md:block">
                  Compliance score 97%
                </div>
                <div className="flex items-center gap-2 rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-2 text-sm text-fuchsia-200">
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Live
                </div>
              </div>
            </div>
            <AnimatePresence>
              {mobileOpen && (
                <motion.nav
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-4 space-y-2 md:hidden"
                >
                  {navItems.map(({ to, label, icon: Icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm ${
                          isActive ? 'bg-white/10 text-white' : 'text-slate-400'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </NavLink>
                  ))}
                </motion.nav>
              )}
            </AnimatePresence>
          </header>

          <main className="mt-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
