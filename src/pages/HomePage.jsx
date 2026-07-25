import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ShieldCheck, Zap } from 'lucide-react'
import { UploadPanel } from '../features/upload/UploadPanel'
import { CropPanel } from '../features/favicon/CropPanel'
import { PreviewPanel } from '../features/favicon/PreviewPanel'
import { ExportPanel } from '../features/export/ExportPanel'
import { ThemeSwitcher } from '../features/theme/ThemeSwitcher'
import { useThemeStore } from '../store/themeStore'

export function HomePage() {
  const mode = useThemeStore((state) => state.mode)

  useEffect(() => {
    const root = document.documentElement
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const resolved = mode === 'system' ? (systemPrefersDark ? 'dark' : 'light') : mode

    root.classList.toggle('dark', resolved === 'dark')
  }, [mode])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.9),_transparent_45%),linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_100%)] text-slate-900 transition-colors dark:bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.85),_transparent_50%),linear-gradient(135deg,_#020617_0%,_#111827_100%)] dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-wrap items-center justify-between rounded-full border border-slate-200/80 bg-white/70 px-4 py-3 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-slate-900 p-2 text-white dark:bg-white dark:text-slate-900">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Favicon Maker</p>
              <h1 className="text-lg font-semibold text-slate-950 dark:text-white">Craft polished icons in minutes</h1>
            </div>
          </div>
          <ThemeSwitcher />
        </header>

        <main className="grid flex-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <UploadPanel />
            <CropPanel />
          </div>
          <div className="space-y-6">
            <PreviewPanel />
            <ExportPanel />
          </div>
        </main>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center justify-between rounded-3xl border border-slate-200/80 bg-white/70 px-6 py-4 text-sm text-slate-600 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300"
        >
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Client-side only</span>
            <span className="flex items-center gap-2"><Zap className="h-4 w-4" /> Optimized for speed</span>
          </div>
          <p>© 2026 Favicon Maker · Version 1.0</p>
        </motion.footer>
      </div>
    </div>
  )
}
