import { cn } from '../utils/cn'

export function Button({ children, className, variant = 'primary', ...props }) {
  const variants = {
    primary:
      'border border-slate-900/10 bg-slate-900 text-white shadow-sm hover:bg-slate-800 dark:border-white/10 dark:bg-white/90 dark:text-slate-950 dark:hover:bg-white',
    secondary:
      'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:bg-slate-800',
    ghost: 'border-0 bg-transparent p-0 text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white',
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:ring-slate-600',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
