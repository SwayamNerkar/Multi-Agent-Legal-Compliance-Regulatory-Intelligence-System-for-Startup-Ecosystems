import { FileText, Image as ImageIcon, Sparkles } from 'lucide-react'
import type { UploadedDocument } from '../types/document'

type Props = {
  document: UploadedDocument
}

export function DocumentPreviewCard({ document }: Props) {
  const isImage = document.content_type.startsWith('image/')
  const processingResult = document.processing_result
  const analysisError = document.analysis_error
  const isAnalyzing = document.isAnalyzing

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

    </div>
  )
}
