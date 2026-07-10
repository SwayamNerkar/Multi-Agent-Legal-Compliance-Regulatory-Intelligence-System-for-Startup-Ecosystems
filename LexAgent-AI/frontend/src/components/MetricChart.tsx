import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const defaultData = [
  { name: 'Jan', value: 58 },
  { name: 'Feb', value: 72 },
  { name: 'Mar', value: 64 },
  { name: 'Apr', value: 85 },
  { name: 'May', value: 91 },
  { name: 'Jun', value: 97 },
]

export function MetricChart({ data = defaultData }: { data?: Array<{ name: string; value: number }> }) {
  return (
    <div className="h-64 w-full rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="fillValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
          <Tooltip />
          <Area type="monotone" dataKey="value" stroke="#a78bfa" fillOpacity={1} fill="url(#fillValue)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
