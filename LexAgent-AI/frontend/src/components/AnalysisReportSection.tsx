import { CheckCircle2, ChevronRight, Activity, Scale, ShieldAlert, FileCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import type { UploadedDocument } from '../types/document'

type Props = {
  document: UploadedDocument
}

export function AnalysisReportSection({ document }: Props) {
  const analysis = document.analysis_result
  if (!analysis) return null

  const compliancePercent = analysis.overall_score ?? 0
  
  const legalAnalysis = analysis.legal_analysis as any
  const riskAnalysis = analysis.risk_analysis as any
  const regAnalysis = analysis.regulatory_analysis as any
  const recAnalysis = analysis.recommendations as any

  const severityStr = riskAnalysis?.severity || 'Low'
  const riskScore = severityStr === 'High' ? 30 : severityStr === 'Medium' ? 55 : 80

  const steps = ['Document received', 'Text extracted', 'Compliance checked', 'Risks evaluated', 'Recommendations ready']

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-12 rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_60px_rgba(15,23,42,0.4)] backdrop-blur-md"
    >
      <div className="mb-8 flex items-center gap-3 border-b border-white/10 pb-6">
        <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 p-3 text-white">
          <Activity className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Compliance & Risk Report</h2>
          <p className="text-sm text-slate-400">Analysis for <span className="text-slate-200 font-medium">{document.filename}</span></p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        
        {/* Main Content Area */}
        <div className="space-y-8">
          
          {/* Summary & Type */}
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">Document Type</p>
              <p className="mt-1 text-lg font-medium text-slate-200">{analysis.document_type || 'Unknown'}</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">Executive Summary</p>
              <p className="mt-2 text-base leading-relaxed text-slate-300">{analysis.summary}</p>
            </div>
          </div>

          {/* 4 Agents Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            
            {/* Legal */}
            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5 transition-colors hover:bg-blue-500/10">
              <div className="flex items-center gap-2 text-blue-400">
                <Scale className="h-5 w-5" />
                <h3 className="font-semibold text-white">Legal Agent</h3>
              </div>
              <div className="mt-3 text-sm text-slate-300 space-y-2">
                {legalAnalysis?.missing_clauses?.length ? (
                  <p><span className="text-slate-400 font-medium">Missing:</span> {legalAnalysis.missing_clauses.join(', ')}</p>
                ) : <p className="text-slate-500 italic">No missing clauses detected.</p>}
              </div>
            </div>

            {/* Risk */}
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 transition-colors hover:bg-amber-500/10">
              <div className="flex items-center gap-2 text-amber-400">
                <ShieldAlert className="h-5 w-5" />
                <h3 className="font-semibold text-white">Risk Agent</h3>
              </div>
              <div className="mt-3 text-sm text-slate-300">
                <p><span className="text-slate-400 font-medium">Severity:</span> <span className={severityStr === 'High' ? 'text-rose-400 font-bold' : severityStr === 'Medium' ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>{severityStr}</span></p>
                {riskAnalysis?.explanation && (
                  <p className="mt-1 line-clamp-2">{riskAnalysis.explanation}</p>
                )}
              </div>
            </div>

            {/* Regulatory */}
            <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-5 transition-colors hover:bg-purple-500/10">
              <div className="flex items-center gap-2 text-purple-400">
                <FileCheck className="h-5 w-5" />
                <h3 className="font-semibold text-white">Regulatory Agent</h3>
              </div>
              <div className="mt-3 text-sm text-slate-300 space-y-2">
                {regAnalysis?.frameworks?.length ? (
                  <p><span className="text-slate-400 font-medium">Frameworks:</span> {regAnalysis.frameworks.join(', ')}</p>
                ) : <p className="text-slate-500 italic">No specific frameworks mapped.</p>}
              </div>
            </div>

            {/* Recommendations */}
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 transition-colors hover:bg-emerald-500/10">
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
                <h3 className="font-semibold text-white">Action Plan</h3>
              </div>
              <div className="mt-3 text-sm text-slate-300">
                <ul className="space-y-1">
                  {recAnalysis?.recommendations?.slice(0, 2).map((rec: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/50" />
                      <span className="line-clamp-2">{rec}</span>
                    </li>
                  ))}
                  {(!recAnalysis?.recommendations || recAnalysis.recommendations.length === 0) && (
                     <li className="text-slate-500 italic">No recommendations provided.</li>
                  )}
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* Sidebar Metrics Area */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/5 bg-black/20 p-6 text-center">
             <p className="text-sm font-medium text-slate-400">Compliance Score</p>
             <div className="mx-auto mt-4 flex h-32 w-32 items-center justify-center rounded-full border-[6px] border-emerald-500/20 bg-emerald-500/10">
                <span className="text-4xl font-black tracking-tighter text-emerald-400">{compliancePercent}</span>
             </div>
          </div>

          <div className="rounded-3xl border border-white/5 bg-black/20 p-6 text-center">
             <p className="text-sm font-medium text-slate-400">Security / Risk Score</p>
             <div className="mx-auto mt-4 flex h-32 w-32 items-center justify-center rounded-full border-[6px] border-amber-500/20 bg-amber-500/10">
                <span className="text-4xl font-black tracking-tighter text-amber-400">{riskScore}</span>
             </div>
          </div>
          
          <div className="rounded-3xl border border-white/5 bg-black/20 p-5">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Pipeline Timeline</p>
            <div className="space-y-3">
              {steps.map((step, index) => (
                <div key={step} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-[10px] font-bold text-emerald-300">{index + 1}</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </motion.section>
  )
}
