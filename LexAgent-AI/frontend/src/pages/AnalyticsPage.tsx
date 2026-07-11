import { useEffect, useState } from 'react'
import { BarChart3, TrendingUp } from 'lucide-react'
import { MetricChart } from '../components/MetricChart'
import type { UploadedDocument } from '../types/document'

export function AnalyticsPage() {
  const [documents, setDocuments] = useState<UploadedDocument[]>([])

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/v1/documents')
        if (response.ok) {
          const data = await response.json()
          setDocuments(data.documents || [])
        }
      } catch (err) {
        console.error(err)
      }
    }
    void load()
  }, [])

  const analyzedDocs = documents.filter(d => d.analysis_result)
  
  const highRiskFlags = documents.filter(d => {
    const sev = (d.analysis_result?.risk_analysis as any)?.severity
    return sev === 'High'
  }).length

  const stats = [
    { label: 'Contracts reviewed', value: String(documents.length) },
    { label: 'High-risk flags', value: String(highRiskFlags) },
    { label: 'Multi-agent scans', value: String(analyzedDocs.length) },
  ]

  const defaultChartData = [
    { name: 'Jan', value: 80 },
    { name: 'Feb', value: 85 },
    { name: 'Mar', value: 88 },
    { name: 'Apr', value: 92 },
    { name: 'May', value: 95 }
  ]

  const chartData = analyzedDocs.map((doc) => {
    const d = new Date(doc.uploaded_at)
    return {
      name: `${d.toLocaleString('default', { month: 'short' })} ${d.getDate()}`,
      value: doc.analysis_result?.overall_score ?? 90
    }
  }).reverse()

  const finalChartData = chartData.length > 0 ? chartData : defaultChartData

  return (
    <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <BarChart3 className="h-4 w-4" />
          <p className="text-sm font-semibold">Analytics</p>
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-white">Performance signals from your legal operations.</h2>
        <div className="mt-6">
          <MetricChart data={finalChartData} />
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <TrendingUp className="h-4 w-4" />
          <p className="text-sm font-semibold">Snapshot</p>
        </div>
        <div className="mt-4 space-y-3">
          {stats.map((item) => (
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
