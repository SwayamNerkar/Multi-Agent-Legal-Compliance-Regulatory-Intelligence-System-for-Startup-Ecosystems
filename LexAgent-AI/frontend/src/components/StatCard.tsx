import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

type StatCardProps = {
  title: string
  value: string
  detail: string
  icon: LucideIcon
  accent?: string
}

export function StatCard({ title, value, detail, icon: Icon, accent = 'from-fuchsia-500 to-violet-500' }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className="rounded-[24px] border border-white/10 bg-slate-950/70 p-4 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur"
    >
      <div className={`inline-flex rounded-2xl bg-gradient-to-br ${accent} p-2 text-white`}>
        <Icon className="h-4 w-4" />
      </div>
      <p className="mt-4 text-sm text-slate-400">{title}</p>
      <p className="mt-1 text-2xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{detail}</p>
    </motion.div>
  )
}
