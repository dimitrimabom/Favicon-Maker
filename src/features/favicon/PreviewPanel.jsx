import { Monitor, Smartphone, SquareStack, ScanLine } from 'lucide-react'
import { Card } from '../../shared/components/Card'
import { useFaviconStore } from '../../store/faviconStore'

const browserPanels = [
  { label: 'Chrome', icon: Monitor },
  { label: 'Safari', icon: Monitor },
  { label: 'Firefox', icon: ScanLine },
  { label: 'Edge', icon: SquareStack },
]

const devicePanels = [
  { label: 'iPhone', icon: Smartphone },
  { label: 'Android', icon: Smartphone },
  { label: 'Desktop', icon: Monitor },
  { label: 'Windows', icon: SquareStack },
]

export function PreviewPanel() {
  const { uploadedImage } = useFaviconStore()

  if (!uploadedImage) return null

  return (
    <Card className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Preview</p>
        <h2 className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">See the icon everywhere</h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/60">
          <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Browser tabs</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {browserPanels.map(({ label, icon: Icon }) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-slate-900">
                <div className="mb-2 flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{label}</span>
                </div>
                <div className="flex h-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
                  <img src={uploadedImage.previewUrl} alt="Preview favicon" className="h-8 w-8 rounded-lg object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/60">
          <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Device homescreens</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {devicePanels.map(({ label, icon: Icon }) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-slate-900">
                <div className="mb-2 flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{label}</span>
                </div>
                <div className="flex h-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
                  <img src={uploadedImage.previewUrl} alt="Preview favicon" className="h-8 w-8 rounded-2xl object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
