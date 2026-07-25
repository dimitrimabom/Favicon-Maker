import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { UploadCloud, ImageIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../shared/utils/cn'

export function Dropzone({ onFile, error, isUploading }) {
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles?.[0]
    if (file) onFile(file)
  }, [onFile])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/webp': ['.webp'],
      'image/svg+xml': ['.svg'],
    },
    maxSize: 10 * 1024 * 1024,
    multiple: false,
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'rounded-3xl border border-dashed border-slate-300 bg-slate-50/80 p-8 text-center transition dark:border-white/10 dark:bg-slate-950/50',
        isDragActive && 'border-slate-500 bg-slate-100 dark:bg-slate-900',
      )}
      {...getRootProps()}
      role="button"
      tabIndex={0}
      aria-label="Upload image"
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-3">
        <div className="rounded-2xl bg-white p-3 shadow-sm dark:bg-slate-900">
          {isUploading ? <UploadCloud className="h-8 w-8 animate-pulse text-slate-700 dark:text-slate-300" /> : <ImageIcon className="h-8 w-8 text-slate-700 dark:text-slate-300" />}
        </div>
        <div>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">
            {isDragActive ? 'Drop your image here' : 'Drag and drop or click to upload'}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">PNG, JPG, WEBP, or SVG up to 10MB</p>
        </div>
        {error ? <p className="text-sm text-rose-500">{error}</p> : null}
      </div>
    </motion.div>
  )
}
