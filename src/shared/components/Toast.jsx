import { useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

export function Toast({ message, visible }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (visible) {
      setShow(true)
      const timer = window.setTimeout(() => setShow(false), 1800)
      return () => window.clearTimeout(timer)
    }
  }, [visible])

  if (!show) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 shadow-lg dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
      <CheckCircle2 className="h-4 w-4" />
      {message}
    </div>
  )
}
