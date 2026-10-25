import { GW, GH, ART_COLORS, setDollArt } from './girl'

const files = import.meta.glob('./assets/doll/**/*.png', { eager: true, query: '?url', import: 'default' })

const loadImage = (url) => new Promise((resolve, reject) => {
  const img = new Image()
  img.onload = () => resolve(img)
  img.onerror = reject
  img.src = url
})

const hex = (d, i) => '#' + [d[i], d[i + 1], d[i + 2]].map(v => v.toString(16).padStart(2, '0')).join('')

export async function loadDollArt() {
  const c = document.createElement('canvas')
  c.width = GW
  c.height = GH
  const x = c.getContext('2d', { willReadFrequently: true })
  const layers = {}
  await Promise.all(Object.entries(files).map(async ([file, url]) => {
    const img = await loadImage(url)
    x.clearRect(0, 0, GW, GH)
    x.drawImage(img, 0, 0)
    const d = x.getImageData(0, 0, GW, GH).data
    const roles = new Array(GW * GH).fill(null)
    for (let i = 0; i < GW * GH; i++) if (d[i * 4 + 3]) roles[i] = ART_COLORS[hex(d, i * 4)] || null
    layers[file.replace('./assets/doll/', '').replace('.png', '')] = roles
  }))
  setDollArt(layers)
}
