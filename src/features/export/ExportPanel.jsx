import { useMemo, useState } from 'react'
import { Download, Copy, CheckCircle2, FileArchive, Image as ImageIcon } from 'lucide-react'
import { Button } from '../../shared/components/Button'
import { Card } from '../../shared/components/Card'
import { Input } from '../../shared/components/Input'
import { useFaviconStore } from '../../store/faviconStore'
import { buildManifestJson, downloadSingleFile, exportZip, generateHtmlSnippet } from '../../services/faviconService'

export function ExportPanel() {
  const { generatedFiles, uploadedImage, setDownloadStatus, downloadStatus } = useFaviconStore()
  const [manifestValues, setManifestValues] = useState({ name: 'Acme', shortName: 'Acme', themeColor: '#0f172a', backgroundColor: '#ffffff', display: 'standalone' })
  const [copied, setCopied] = useState(false)

  const manifestJson = useMemo(() => buildManifestJson(manifestValues), [manifestValues])
  const htmlSnippet = useMemo(() => generateHtmlSnippet(), [])

  const handleDownload = async (type) => {
    setDownloadStatus('downloading')
    try {
      if (type === 'zip') {
        await exportZip(generatedFiles)
      } else if (generatedFiles['favicon.ico'] && type === 'ico') {
        await downloadSingleFile(generatedFiles['favicon.ico'], 'favicon.ico')
      } else if (generatedFiles['favicon-16x16.png'] && type === 'png') {
        await downloadSingleFile(generatedFiles['favicon-16x16.png'], 'favicon-16x16.png')
      }
      setDownloadStatus('done')
    } catch {
      setDownloadStatus('error')
    }
  }

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(htmlSnippet)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Card className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Export</p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">Package your assets</h2>
        </div>
        <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800">
          <Download className="h-5 w-5 text-slate-700 dark:text-slate-300" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => handleDownload('ico')} disabled={!generatedFiles['favicon.ico']}>
              <FileArchive className="mr-2 h-4 w-4" /> Download favicon.ico
            </Button>
            <Button variant="secondary" onClick={() => handleDownload('png')} disabled={!generatedFiles['favicon-16x16.png']}>
              <ImageIcon className="mr-2 h-4 w-4" /> Download PNG
            </Button>
            <Button variant="secondary" onClick={() => handleDownload('zip')} disabled={!uploadedImage}>
              <Download className="mr-2 h-4 w-4" /> Export ZIP
            </Button>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-slate-950/60">
            <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Manifest</p>
            <div className="grid gap-3 md:grid-cols-2">
              <Input label="Name" value={manifestValues.name} onChange={(e) => setManifestValues({ ...manifestValues, name: e.target.value })} />
              <Input label="Short name" value={manifestValues.shortName} onChange={(e) => setManifestValues({ ...manifestValues, shortName: e.target.value })} />
              <Input label="Theme color" value={manifestValues.themeColor} onChange={(e) => setManifestValues({ ...manifestValues, themeColor: e.target.value })} />
              <Input label="Background color" value={manifestValues.backgroundColor} onChange={(e) => setManifestValues({ ...manifestValues, backgroundColor: e.target.value })} />
              <Input label="Display" value={manifestValues.display} onChange={(e) => setManifestValues({ ...manifestValues, display: e.target.value })} />
            </div>
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-950 p-3 text-xs text-slate-100">{manifestJson}</pre>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-slate-950/60">
            <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">HTML snippet</p>
            <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-3 text-xs text-slate-100">{htmlSnippet}</pre>
            <Button className="mt-4" onClick={copySnippet}>
              {copied ? <CheckCircle2 className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
              {copied ? 'Copied' : 'Copy snippet'}
            </Button>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
            {downloadStatus === 'done' ? 'Export completed successfully.' : downloadStatus === 'downloading' ? 'Preparing your package…' : 'Ready for download.'}
          </div>
        </div>
      </div>
    </Card>
  )
}
