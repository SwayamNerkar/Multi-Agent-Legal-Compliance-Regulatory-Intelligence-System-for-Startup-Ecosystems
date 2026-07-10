import { CheckCircle2, ChevronDown, ChevronUp, FileText, Image as ImageIcon, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { UploadedDocument } from '../types/document'

type Props = {
  document: UploadedDocument
}

export function DocumentPreviewCard({ document }: Props) {
  const [expanded, setExpanded] = useState(false)
  const isImage = document.content_type.startsWith('image/')
  const processingResult = document.processing_result
  const analysisResult = document.analysis_result
  const analysisError = document.analysis_error
  const isAnalyzing = document.isAnalyzing

  const compliancePercent = analysisResult?.overall_score ?? 0
  const riskScore = analysisResult?.risk_analysis?.severity ? 100 - (analysisResult.risk_analysis.severity === 'High' ? 70 : analysisResult.risk_analysis.severity === 'Medium' ? 45 : 20) : 70
  const steps = ['Document received', 'Text extracted', 'Compliance checked', 'Risks evaluated', 'Recommendations ready']

  return (
    <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-500 p-2 text-white">
          {isImage ? <ImageIcon className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">{document.filename}</p>
          <p className="text-xs text-slate-400">{Math.round(document.size_bytes / 1024)} KB • {document.content_type}</p>
        </div>
      </div>
      <div className="mt-3 text-xs text-slate-500">
        Uploaded {new Date(document.uploaded_at).toLocaleString()}
      </div>
      {processingResult && (
        <div className="mt-3 rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/10 p-3">
          <div className="flex items-center gap-2 text-fuchsia-200">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">Processed</span>
          </div>
          <p className="mt-2 text-xs text-slate-300">
            Status: <span className="font-medium text-white">{processingResult.status || 'completed'}</span>
          </p>
          {processingResult.page_count ? (
            <p className="mt-1 text-xs text-slate-400">Pages: {processingResult.page_count}</p>
          ) : null}
          {processingResult.processing_time ? (
            <p className="mt-1 text-xs text-slate-400">Time: {processingResult.processing_time}</p>
          ) : null}
          {processingResult.extracted_text ? (
            <p className="mt-2 line-clamp-4 text-sm text-slate-200">{processingResult.extracted_text}</p>
          ) : null}
        </div>
      )}

      {isAnalyzing ? (
        <div className="mt-3 rounded-2xl border border-amber-500/20 bg-amber-500/10 p-3 text-sm text-amber-200">
          Analyzing with Gemma…
        </div>
      ) : null}

      {analysisError ? (
        <div className="mt-3 rounded-2xl border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-200">
          {analysisError}
        </div>
      ) : null}

      {analysisResult ? (
        <div className="mt-3 space-y-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">Multi-Agent Dashboard</span>
            </div>
            <button type="button" onClick={() => setExpanded((value) => !value)} className="text-xs text-slate-300">
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Compliance Score</p>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 text-lg font-semibold text-emerald-200">{compliancePercent}</div>
                <p className="text-sm text-slate-300">Overall compliance readiness</p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Overall Risk Score</p>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/40 text-lg font-semibold text-amber-200">{riskScore}</div>
                <p className="text-sm text-slate-300">Current risk posture</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {['Legal Compliance Agent', 'Risk Assessment Agent', 'Regulatory Intelligence Agent', 'Recommendation Agent'].map((title, index) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-slate-950/50 p-3">
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="mt-1 text-xs text-slate-400">{index === 0 ? 'Missing clauses and violations' : index === 1 ? 'Severity and reasons' : index === 2 ? 'Applicable acts and frameworks' : 'Priority fixes and checklist'}</p>
              </div>
            ))}
          </div>

          {expanded ? (
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Summary</p>
                <p className="mt-1 text-sm text-slate-200">{analysisResult.summary}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Document Type</p>
                <p className="mt-1 text-sm text-slate-200">{analysisResult.document_type}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Final Recommendations</p>
                <ul className="mt-2 space-y-1 text-sm text-slate-200">
                  {analysisResult.recommendations && typeof analysisResult.recommendations === 'object' ? Object.values(analysisResult.recommendations as Record<string, unknown>).slice(0, 3).map((item, idx) => (
                    <li key={`${item}-${idx}`} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-emerald-300" /><span>{String(item)}</span></li>
                  )) : <li className="text-slate-400">No action items recommended.</li>}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Timeline of Analysis Steps</p>
                <div className="mt-2 space-y-2">
                  {steps.map((step, index) => (
                    <div key={step} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-fuchsia-500/20 text-xs font-semibold text-fuchsia-200">{index + 1}</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
