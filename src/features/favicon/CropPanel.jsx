import { useEffect, useRef, useState } from 'react'
import { Crop, RotateCcw, ZoomIn, Move } from 'lucide-react'
import { Button } from '../../shared/components/Button'
import { Card } from '../../shared/components/Card'
import { useFaviconStore } from '../../store/faviconStore'

export function CropPanel() {
  const { uploadedImage, cropSettings, setCropSettings, resetCropSettings } = useFaviconStore()
  const canvasRef = useRef(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (!uploadedImage?.previewUrl || !canvasRef.current) return
    const img = new Image()
    img.onload = () => {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      canvas.width = 420
      canvas.height = 420
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      setIsReady(true)
    }
    img.src = uploadedImage.previewUrl
  }, [uploadedImage])

  if (!uploadedImage) {
    return null
  }

  return (
    <Card className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Crop</p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">Shape your icon</h2>
        </div>
        <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800">
          <Crop className="h-5 w-5 text-slate-700 dark:text-slate-300" />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/60">
        <canvas ref={canvasRef} className="w-full rounded-2xl" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          <span>Zoom</span>
          <input
            type="range"
            min="1"
            max="3"
            step="0.1"
            value={cropSettings.zoom}
            onChange={(event) => setCropSettings({ ...cropSettings, zoom: Number(event.target.value) })}
            className="accent-slate-900"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          <span>Position</span>
          <input
            type="range"
            min="0"
            max="100"
            value={cropSettings.x}
            onChange={(event) => setCropSettings({ ...cropSettings, x: Number(event.target.value) })}
            className="accent-slate-900"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={resetCropSettings}>
          <RotateCcw className="mr-2 h-4 w-4" /> Reset crop
        </Button>
        <Button variant="secondary">
          <Move className="mr-2 h-4 w-4" /> Drag image
        </Button>
        <Button variant="secondary">
          <ZoomIn className="mr-2 h-4 w-4" /> Zoom preview
        </Button>
      </div>

      {isReady ? <p className="text-sm text-slate-500">Square crop and zoom adjustments are applied to every generated icon.</p> : null}
    </Card>
  )
}
