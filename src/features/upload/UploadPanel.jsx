import { useState } from 'react'
import { FileImage, Sparkles, ImagePlus } from 'lucide-react'
import { Dropzone } from './Dropzone'
import { Button } from '../../shared/components/Button'
import { Card } from '../../shared/components/Card'
import { useFaviconStore } from '../../store/faviconStore'
import { generateFaviconFiles } from '../../services/faviconService'

export function UploadPanel() {
  const { setUploadedImage, setError, setGenerating, setGeneratedFiles, uploadedImage } = useFaviconStore()
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleFile = async (file) => {
    setIsUploading(true)
    setError('')
    setProgress(0)
    try {
      if (file.size > 10 * 1024 * 1024) {
        throw new Error('File must be 10MB or smaller')
      }
      const previewUrl = URL.createObjectURL(file)
      setUploadedImage({ file, previewUrl, size: file.size, name: file.name, type: file.type })
      setGenerating(true)
      const files = await generateFaviconFiles({ image: file, cropSettings: { zoom: 1 }, onProgress: ({ progress }) => setProgress(progress) })
      setGeneratedFiles(files)
      setGenerating(false)
    } catch (error) {
      setError(error.message || 'Unable to process image')
    } finally {
      setIsUploading(false)
      setProgress(0)
    }
  }

  return (
    <Card className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Upload</p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">Start with your source image</h2>
        </div>
        <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800">
          <ImagePlus className="h-5 w-5 text-slate-700 dark:text-slate-300" />
        </div>
      </div>

      <Dropzone onFile={handleFile} error={useFaviconStore((state) => state.error)} isUploading={isUploading} />

      {uploadedImage ? (
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-950/70">
          <div className="flex items-center gap-3">
            <FileImage className="h-5 w-5 text-slate-500" />
            <div>
              <p className="font-medium text-slate-900 dark:text-white">{uploadedImage.name}</p>
              <p className="text-slate-500">{Math.round(uploadedImage.size / 1024)} KB</p>
            </div>
          </div>
          <Button variant="secondary" onClick={() => useFaviconStore.getState().clear()}>
            Reset
          </Button>
        </div>
      ) : null}

      {isUploading ? (
        <div className="space-y-2">
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
            <div className="h-2 rounded-full bg-slate-900 transition-all dark:bg-white" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-sm text-slate-500">Generating optimized favicons…</p>
        </div>
      ) : null}

      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-600 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          <span>Supports PNG, JPG, WEBP, and SVG with instant client-side processing.</span>
        </div>
      </div>
    </Card>
  )
}
