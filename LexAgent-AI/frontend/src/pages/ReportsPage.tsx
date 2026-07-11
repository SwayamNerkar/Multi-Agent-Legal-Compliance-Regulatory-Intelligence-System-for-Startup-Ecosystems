import { useEffect, useState } from 'react'
import { FileBarChart2, TrendingUp } from 'lucide-react'
import { MetricChart } from '../components/MetricChart'
import type { UploadedDocument } from '../types/document'

export function ReportsPage() {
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
    <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <FileBarChart2 className="h-4 w-4" />
          <p className="text-sm font-semibold">Reports</p>
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-white">Executive reports that look board-ready on day one.</h2>
        <div className="mt-6">
          <MetricChart data={finalChartData} />
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <TrendingUp className="h-4 w-4" />
          <p className="text-sm font-semibold">Recent reports</p>
        </div>
        <div className="mt-4 space-y-3">
          {analyzedDocs.length === 0 ? (
            <p className="text-sm text-slate-400">No compliance reports compiled yet. Upload files to generate them.</p>
          ) : (
            analyzedDocs.map((doc) => {
              const analysis = doc.analysis_result!
              const recs = (analysis.recommendations as any)?.recommendations || []
              return (
                <div key={doc.filename} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-white truncate max-w-[70%]">{doc.filename}</p>
                    <span className="text-sm text-emerald-400 font-bold">Score: {analysis.overall_score}%</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">Type: {analysis.document_type || 'Unknown'}</p>
                  <p className="mt-1 text-sm text-slate-300 line-clamp-2">
                    {recs.length > 0 ? `Key Rec: ${recs[0]}` : analysis.summary}
                  </p>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
