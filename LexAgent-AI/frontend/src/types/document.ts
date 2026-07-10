export type ProcessingResult = {
  extracted_text: string
  page_count?: number | null
  detected_language?: string | null
  processing_time?: string
  status?: string
}

export type AnalysisResult = {
  summary: string
  document_type: string
  legal_analysis?: Record<string, unknown>
  risk_analysis?: Record<string, unknown>
  regulatory_analysis?: Record<string, unknown>
  recommendations?: Record<string, unknown>
  overall_score?: number
  legal_risks?: string[]
  compliance_gaps?: string[]
  recommended_actions?: string[]
}

export type UploadedDocument = {
  id: string
  filename: string
  stored_filename: string
  content_type: string
  size_bytes: number
  uploaded_at: string
  saved_path: string
  processing_result?: ProcessingResult | null
  analysis_result?: AnalysisResult | null
  analysis_error?: string | null
  isAnalyzing?: boolean
}
