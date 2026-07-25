import { cn } from '../utils/cn'

export function PreviewCard({ title, children, className }) {
  return (
    <div className={cn('rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-slate-900/70', className)}>
      <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</p>
      {children}
    </div>
  )
}
