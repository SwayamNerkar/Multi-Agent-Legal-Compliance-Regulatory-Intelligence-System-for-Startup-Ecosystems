

import { useEffect, useState } from 'react'
import { AlertTriangle, CheckCircle2, FileText, ShieldCheck, Sparkles } from 'lucide-react'
import { StatCard } from '../components/StatCard'
import { MetricChart } from '../components/MetricChart'
import { ChatPanel } from '../components/ChatPanel'
import type { UploadedDocument } from '../types/document'

export function DashboardPage() {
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

  const totalCoverage = documents.length
  
  const analyzedDocs = documents.filter(d => d.analysis_result)
  
  const avgScore = analyzedDocs.length 
    ? Math.round(analyzedDocs.reduce((acc, curr) => acc + (curr.analysis_result?.overall_score ?? 0), 0) / analyzedDocs.length)
    : 100

  // Risk severity analysis
  const openReviewItems = documents.filter(d => {
    const sev = (d.analysis_result?.risk_analysis as any)?.severity
    return !d.analysis_result || sev === 'High' || sev === 'Medium'
  }).length

  // Build tasks dynamically based on compliance gaps and missing clauses
  const dynamicTasks = documents.flatMap((d) => {
    const missing = (d.analysis_result?.legal_analysis as any)?.missing_clauses || []
    return missing.map((gap: string) => ({
      title: `${gap} - check ${d.filename}`,
      status: 'Missing Clause',
      color: 'text-amber-300'
    }))
  }).slice(0, 4)

  const tasksList = dynamicTasks.length > 0 ? dynamicTasks : [
    { title: 'Upload contracts & policies to view gaps', status: 'Waiting for intake', color: 'text-slate-400' }
  ]

  // Render chart based on actual compliance score progression
  const chartData = analyzedDocs.map((doc) => {
    const d = new Date(doc.uploaded_at)
    return {
      name: `${d.toLocaleString('default', { month: 'short' })} ${d.getDate()}`,
      value: doc.analysis_result?.overall_score ?? 90
    }
  }).reverse()

  const defaultChartData = [
    { name: 'Jan', value: 80 },
    { name: 'Feb', value: 85 },
    { name: 'Mar', value: 88 },
    { name: 'Apr', value: 92 },
    { name: 'May', value: 95 }
  ]
  const finalChartData = chartData.length > 0 ? chartData : defaultChartData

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
              {totalCoverage > 0 ? 'Active monitor live' : 'Intake pending'}
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <StatCard title="Policy coverage" value={String(totalCoverage)} detail="Active monitors" icon={ShieldCheck} />
            <StatCard title="Risk reduction" value={`${avgScore}%`} detail="Compliance rating" icon={CheckCircle2} />
            <StatCard title="Open review items" value={String(openReviewItems)} detail="Escalated for counsel" icon={AlertTriangle} />
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
          <div className="flex items-center gap-2 text-fuchsia-200">
            <Sparkles className="h-4 w-4" />
            <p className="text-sm font-semibold">AI assistant summary</p>
          </div>
          {analyzedDocs.length > 0 ? (
            <p className="mt-4 text-sm text-slate-400">
              Analyzed {analyzedDocs.length} policy files. Top document Type is "{analyzedDocs[0].analysis_result?.document_type || 'Contract'}" and compliance rating is at {avgScore}%.
            </p>
          ) : (
            <p className="mt-4 text-sm text-slate-400">
              No analyzed files found. Upload and process documents in the intake section to populate your AI compliance copilot dashboard.
            </p>
          )}
          <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-400">Active Diligence Packet</p>
            <p className="mt-2 text-lg font-semibold text-white">
              {documents.length > 0 ? documents[0].filename : 'No files uploaded yet'}
            </p>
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
              {avgScore} / 100
            </div>
          </div>
          <div className="mt-4">
            <MetricChart data={finalChartData} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
            <div className="flex items-center gap-2 text-fuchsia-200">
              <FileText className="h-4 w-4" />
              <p className="text-sm font-semibold">Active tasks</p>
            </div>
            <div className="mt-4 space-y-3">
              {tasksList.map((task, index) => (
                <div key={index} className="flex items-center justify-between rounded-2xl bg-white/5 px-3 py-3">
                  <div>
                    <p className="text-sm text-white line-clamp-1">{task.title}</p>
                    <p className={`text-xs ${task.color}`}>{task.status}</p>
                  </div>
                  <div className="rounded-full border border-white/10 px-2 py-1 text-xs text-slate-400">Action</div>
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
