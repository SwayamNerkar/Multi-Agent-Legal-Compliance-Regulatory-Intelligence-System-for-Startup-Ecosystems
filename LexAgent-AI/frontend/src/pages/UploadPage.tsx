import { useEffect, useState } from 'react'
import { FileCheck2, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { UploadDropzone } from '../components/UploadDropzone'
import { UploadProgress } from '../components/UploadProgress'
import { DocumentPreviewCard } from '../components/DocumentPreviewCard'
import type { AnalysisResult, ProcessingResult, UploadedDocument } from '../types/document'
import { AnalysisReportSection } from '../components/AnalysisReportSection'

export function UploadPage() {
  const [documents, setDocuments] = useState<UploadedDocument[]>([])
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)

  const fetchDocuments = async () => {
    const response = await fetch('http://127.0.0.1:8000/api/v1/documents')
    const data = await response.json()
    const nextDocuments = data.documents || []
    setDocuments(nextDocuments)
    return nextDocuments as UploadedDocument[]
  }

  useEffect(() => {
    void fetchDocuments()
  }, [])

  const processFile = async (file: File) => {
    const endpoint = file.type === 'application/pdf' ? 'http://127.0.0.1:8000/api/v1/process/pdf' : 'http://127.0.0.1:8000/api/v1/process/image'
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`Processing failed for ${file.name}`)
    }

    return (await response.json()) as ProcessingResult
  }

  const analyzeFile = async (text: string, filename: string) => {
    const response = await fetch('http://127.0.0.1:8000/api/v1/multi-agent/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })

    if (!response.ok) {
      throw new Error(`Analysis failed for ${filename}`)
    }

    return (await response.json()) as AnalysisResult
  }

  const handleUpload = async (files: File[]) => {
    setUploading(true)
    setProgress(10)
    const formData = new FormData()
    files.forEach((file) => formData.append('files', file))

    try {
      const response = await fetch('http://127.0.0.1:8000/api/v1/upload', {
        method: 'POST',
        body: formData,
      })
      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const processingResults = await Promise.all(files.map((file) => processFile(file)))
      const processedDocuments = await Promise.all(
        files.map(async (file, index) => ({
          filename: file.name,
          processing_result: processingResults[index],
          analysis_result: await analyzeFile(processingResults[index].extracted_text || '', file.name),
        })),
      )

      // Persist results on the backend DocumentStore
      await Promise.all(
        processedDocuments.map((doc) =>
          fetch(`http://127.0.0.1:8000/api/v1/documents/${encodeURIComponent(doc.filename)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              processing_result: doc.processing_result,
              analysis_result: doc.analysis_result,
            }),
          })
        )
      )

      const latestDocuments = await fetchDocuments()
      const mergedDocuments = latestDocuments.map((document) => {
        const match = processedDocuments.find((item) => item.filename === document.filename)
        if (!match) return document
        return {
          ...document,
          processing_result: match.processing_result,
          analysis_result: match.analysis_result,
          isAnalyzing: false,
          analysis_error: null,
        }
      })

      setDocuments(mergedDocuments)
      setProgress(100)
    } catch (error) {
      console.error(error)
      setProgress(0)
    } finally {
      setUploading(false)
      setTimeout(() => setProgress(0), 700)
    }
  }

  return (
    <>
      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
          <div className="flex items-center gap-2 text-fuchsia-200">
            <FileCheck2 className="h-4 w-4" />
            <p className="text-sm font-semibold">Document intake</p>
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-white">Upload contracts, policies, and diligence files.</h2>
          <p className="mt-3 text-sm text-slate-400">
            Drag and drop your legal documents to add them into the workspace with validation and local storage.
          </p>
          <div className="mt-6">
            <UploadDropzone onFilesSelected={handleUpload} onUploadStart={() => setUploading(true)} />
          </div>
          {uploading && <div className="mt-4"><UploadProgress progress={progress} filename="Uploading documents" /></div>}
        </div>

        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur"
          >
            <div className="flex items-center gap-2 text-fuchsia-200">
              <ShieldCheck className="h-4 w-4" />
              <p className="text-sm font-semibold">Upload history</p>
            </div>
            <div className="mt-4 space-y-3">
              {documents.length === 0 ? (
                <p className="text-sm text-slate-400">No documents uploaded yet.</p>
              ) : (
                documents.map((document) => <DocumentPreviewCard key={document.id} document={document} />)
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {documents.filter(d => d.analysis_result).map(doc => (
        <AnalysisReportSection key={doc.filename} document={doc} />
      ))}
    </>
  )
}
