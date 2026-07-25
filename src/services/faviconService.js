import JSZip from 'jszip'
import { saveAs } from 'file-saver'

const DEFAULT_NAME = 'My Favicon'
const DEFAULT_SHORT_NAME = 'Favicon'
const DEFAULT_THEME_COLOR = '#0f172a'
const DEFAULT_BG_COLOR = '#ffffff'
const DEFAULT_DISPLAY = 'standalone'

export function createManifest(values = {}) {
  return {
    name: values.name || DEFAULT_NAME,
    short_name: values.shortName || DEFAULT_SHORT_NAME,
    theme_color: values.themeColor || DEFAULT_THEME_COLOR,
    background_color: values.backgroundColor || DEFAULT_BG_COLOR,
    display: values.display || DEFAULT_DISPLAY,
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}

export function buildManifestJson(values = {}) {
  return JSON.stringify(createManifest(values), null, 2)
}

export function generateHtmlSnippet(values = {}) {
  return [`<link rel="icon" href="/favicon.ico">`, `<link rel="icon" sizes="16x16" href="/favicon-16x16.png">`, `<link rel="icon" sizes="32x32" href="/favicon-32x32.png">`, `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`].join('\n')
}

export async function generateFaviconFiles({ image, cropSettings, onProgress }) {
  const img = await loadImage(image)

  const files = {}
  const sizes = [
    { name: 'favicon-16x16.png', size: 16 },
    { name: 'favicon-32x32.png', size: 32 },
    { name: 'favicon-48x48.png', size: 48 },
    { name: 'favicon-64x64.png', size: 64 },
    { name: 'android-chrome-192x192.png', size: 192 },
    { name: 'android-chrome-512x512.png', size: 512 },
  ]

  const draw = async (size, type = 'image/png') => {
    const target = document.createElement('canvas')
    const targetCtx = target.getContext('2d')
    target.width = size
    target.height = size

    const zoom = Math.max(1, cropSettings?.zoom || 1)
    const sourceWidth = img.width / zoom
    const sourceHeight = img.height / zoom
    const sourceX = (img.width - sourceWidth) / 2
    const sourceY = (img.height - sourceHeight) / 2

    targetCtx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, size, size)
    return new Promise((resolve) => target.toBlob(resolve, type, 0.92))
  }

  const icoBlob = await draw(64, 'image/png')
  files['favicon.ico'] = new File([icoBlob], 'favicon.ico', { type: 'image/x-icon' })

  for (const [index, entry] of sizes.entries()) {
    const blob = await draw(entry.size)
    files[entry.name] = new File([blob], entry.name, { type: 'image/png' })
    onProgress?.({ progress: Math.round(((index + 1) / sizes.length) * 100) })
  }

  const appleBlob = await draw(180)
  files['apple-touch-icon.png'] = new File([appleBlob], 'apple-touch-icon.png', { type: 'image/png' })

  const manifestBlob = new Blob([buildManifestJson()], { type: 'application/json' })
  files['site.webmanifest'] = new File([manifestBlob], 'site.webmanifest', { type: 'application/json' })
  files['favicon-html.txt'] = new File([generateHtmlSnippet()], { type: 'text/plain' })

  return files
}

export async function downloadSingleFile(file, name) {
  saveAs(file, name)
}

export async function exportZip(files) {
  const zip = new JSZip()
  Object.entries(files).forEach(([name, file]) => {
    if (file) {
      zip.file(name, file)
    }
  })
  const content = await zip.generateAsync({ type: 'blob' })
  saveAs(content, 'favicons.zip')
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = reader.result
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
