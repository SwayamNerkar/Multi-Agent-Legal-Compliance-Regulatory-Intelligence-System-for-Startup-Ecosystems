import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, UploadCloud } from 'lucide-react'

const MAX_SIZE_BYTES = 10 * 1024 * 1024
const ACCEPTED_TYPES = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg']

type UploadDropzoneProps = {
  onFilesSelected?: (files: File[]) => void
  onUploadStart?: () => void
}

export function UploadDropzone({ onFilesSelected, onUploadStart }: UploadDropzoneProps) {
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (files.length === 0) setError('')
  }, [files])

  const validateFiles = (incoming: FileList | File[]) => {
    const list = Array.from(incoming)
    const invalid = list.find((file) => !ACCEPTED_TYPES.includes(file.type) || file.size > MAX_SIZE_BYTES)
    if (invalid) {
      setError('Only PDF and image files up to 10MB are supported.')
      return []
    }
    setError('')
    return list
  }

  const handleFiles = (incoming: FileList | File[]) => {
    const list = validateFiles(incoming)
    if (list.length === 0) return
    setFiles(list)
    onFilesSelected?.(list)
    onUploadStart?.()
  }

  return (
    <div className="space-y-4">
      <motion.label
        onDragOver={(event) => {
          event.preventDefault()
          setDragActive(true)
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragActive(false)
          handleFiles(event.dataTransfer.files)
        }}
        whileHover={{ scale: 1.01 }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed p-10 text-center transition ${
          dragActive ? 'border-fuchsia-400 bg-fuchsia-500/10' : 'border-white/15 bg-white/5'
        }`}
      >
        <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-500 p-3 text-white">
          <UploadCloud className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-white">Drop legal documents here</h3>
        <p className="mt-2 max-w-md text-sm text-slate-400">
          PDF files, contracts, and compliance images can be added instantly.
        </p>
        <p className="mt-2 text-xs text-slate-500">Accepted: PDF, PNG, JPG • Max 10MB each</p>
        <input
          type="file"
          multiple
          accept=".pdf,image/png,image/jpeg,image/jpg"
          className="hidden"
          onChange={(event) => event.target.files && handleFiles(event.target.files)}
        />
      </motion.label>

      {error && <p className="text-sm text-rose-300">{error}</p>}

      {files.length > 0 && (
        <div className="rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
          <p className="text-sm font-semibold text-white">Ready to upload</p>
          <div className="mt-3 space-y-2">
            {files.map((file) => (
              <div key={file.name} className="flex items-center gap-3 rounded-2xl bg-white/5 px-3 py-3">
                <FileText className="h-4 w-4 text-fuchsia-300" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-white">{file.name}</p>
                  <p className="text-xs text-slate-400">{Math.round(file.size / 1024)} KB</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
