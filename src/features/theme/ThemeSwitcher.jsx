import { MoonStar, Sun, MonitorSmartphone } from 'lucide-react'
import { useThemeStore } from '../../store/themeStore'

const modes = [
  { key: 'light', label: 'Light', icon: Sun },
  { key: 'dark', label: 'Dark', icon: MoonStar },
  { key: 'system', label: 'System', icon: MonitorSmartphone },
]

export function ThemeSwitcher() {
  const mode = useThemeStore((state) => state.mode)
  const setMode = useThemeStore((state) => state.setMode)

  return (
    <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 p-1 shadow-sm dark:border-white/10 dark:bg-slate-900/80">
      {modes.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          type="button"
          className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition ${mode === key ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
          onClick={() => setMode(key)}
          aria-pressed={mode === key}
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </div>
  )
}
