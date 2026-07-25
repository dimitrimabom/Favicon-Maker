import { cn } from '../utils/cn'

export function Input({ label, className, ...props }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
      {label ? <span>{label}</span> : null}
      <input
        className={cn(
          'rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-100',
          className,
        )}
        {...props}
      />
    </label>
  )
}
