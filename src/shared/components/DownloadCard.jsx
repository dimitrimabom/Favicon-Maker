import { Download } from 'lucide-react'
import { Button } from './Button'

export function DownloadCard({ title, description, actionLabel, onAction }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-slate-950/60">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</p>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
        <div className="rounded-2xl bg-white p-2 shadow-sm dark:bg-slate-900">
          <Download className="h-4 w-4 text-slate-600 dark:text-slate-300" />
        </div>
      </div>
      <Button className="mt-4" onClick={onAction}>
        {actionLabel}
      </Button>
    </div>
  )
}
