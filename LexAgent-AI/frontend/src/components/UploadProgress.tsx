type UploadProgressProps = {
  progress: number
  filename?: string
}

export function UploadProgress({ progress, filename }: UploadProgressProps) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>{filename ?? 'Uploading files'}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 transition-all" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
