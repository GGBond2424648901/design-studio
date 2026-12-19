import {canServeAsset} from './public-data.mjs'
import fs from 'node:fs'
import path from 'node:path'
const local = {
  'jquery.min.js': 'jquery/dist/jquery.min.js',
  'jquery.js': 'jquery/dist/jquery.min.js',
  scrollreveal: 'scrollreveal/dist/scrollreveal.min.js',
  'boxicons.min.css': 'boxicons/css/boxicons.min.css',
  'remixicon.css': 'remixicon/fonts/remixicon.css',
  'bootstrap.bundle.min.js': 'bootstrap/dist/js/bootstrap.bundle.min.js',
  'bootstrap-icons.css': 'bootstrap-icons/font/bootstrap-icons.css',
  'all.js': '@fortawesome/fontawesome-free/js/all.min.js',
  'all.min.js': '@fortawesome/fontawesome-free/js/all.min.js',
  'Chart.min.js': 'chart.js/dist/Chart.min.js',
  'Chart.min.css': 'chart.js/dist/Chart.min.css',
  'simple-datatables.min.js': 'simple-datatables/dist/umd/simple-datatables.js',
  'style.min.css': 'simple-datatables/dist/style.css',
  'simplelightbox.min.css': 'simplelightbox/dist/simple-lightbox.min.css',
  'simplelightbox.min.js': 'simplelightbox/dist/simple-lightbox.min.js',
  'ionicons.esm.js': 'ionicons/dist/ionicons/ionicons.esm.js',
  'alpine.min.js': 'alpinejs/dist/alpine.js',
}
function adjust(html, id) {
  if (id === 'timer-bootstrap')
    html = html.replaceAll('../images/logo.png', 'images/logo.png')
  if (id === 'aviato-e-commerce-template')
    html = html.replaceAll(
      'single-products/product-7.jpg',
      'single-products/product-6.jpg',
    )
  const demoImages = ['forma', 'interior', 'sonic', 'lumen']
  let image = 0
  const resolve = (url) => {
    const name = url.split('?')[0].split('/').at(-1)
    const v = local[name] || local[name.toLowerCase()]
    if (v) return '/deps/' + v
    if (
      /dummyimage|placehold|unsplash|randomuser|pravatar|ui-avatars/.test(url)
    )
      return '/art/' + demoImages[image++ % 4] + '.webp'
    return ''
  }
  html = html
    .replace(/<script[^>]*src=["'][^"']*google-map[^>]*><\/script>/gi, '')
    .replace(
      /<script\b[^>]*\bsrc=["'](https?:\/\/[^"']+)["'][^>]*>\s*<\/script>/gi,
      (full, u) => (resolve(u) ? full.replace(u, resolve(u)) : ''),
    )
    .replace(
      /<link\b[^>]*href=["'](https?:\/\/[^"']+)["'][^>]*>/gi,
      (full, u) => (resolve(u) ? full.replace(u, resolve(u)) : ''),
    )
    .replace(
      /(<img\b[^>]*?src=["'])(https?:\/\/[^"']+)(["'])/gi,
      (_, a, b, z) => a + (resolve(b) || '/art/forma.webp') + z,
    )
    .replace(/\sintegrity=["'][^"']*["']/g, '')
    .replaceAll('../../node_modules/zdog/', '/work/zdog/')
    .replaceAll(
      'https://unpkg.com/zdog@1/dist/zdog.dist.min.js',
      '/work/zdog/dist/zdog.dist.min.js',
    )
    .replace(/<base\b[^>]+>/gi, '')
  const head =
    '<script type="importmap">' +
    JSON.stringify({
      imports: { animejs: '/work/anime/dist/modules/index.js' },
    }) +
    '</script>' +
    `<script>addEventListener("submit",e=>{e.preventDefault();tip()},true);function tip(){let m=document.createElement("div");m.style="position:fixed;z-index:2147483647;bottom:18px;left:50%;transform:translateX(-50%);background:#181820;color:white;padding:10px 17px;border-radius:12px;font:14px sans-serif";m.textContent="本地设计预览 · 不提交数据或跳转外站";document.body.append(m);setTimeout(()=>m.remove(),1800)}
 addEventListener("click",e=>{let a=e.target.closest?.('a');if(a&&a.getAttribute('href')&&(!a.href.startsWith(location.origin+"/work/")||a.download)){e.preventDefault();tip()}},true);
 </script><style>body{font-family:Arial,sans-serif} img[src^="/art/"]{object-fit:cover} </style>`
  return html.replace(/<head\b[^>]*>/i, (match) => match + head)
}
const allowed = (fs.existsSync('sources') ? fs.readdirSync('sources', { withFileTypes: true }) : [])
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
export function stream(root, file, res, work = false) {
  let parts = file.split('/').filter(Boolean)
  if (
    !parts.length ||
    parts.some((p) => p.startsWith('.') || /[:\\\x00]/.test(p)) ||
    (work && !allowed.includes(parts[0]))
  )
    return res.writeHead(404).end()
  const target = path.resolve(root, ...parts)
  const s = fs.statSync(target, { throwIfNoEntry: false })
  if (
    !s?.isFile() ||
    !fs.realpathSync(target).startsWith(fs.realpathSync(root) + path.sep)
  )
    return res.writeHead(404).end()
  const ext = path.extname(target).slice(1).toLowerCase()
  const type = {
    html: 'text/html;charset=utf-8',
    css: 'text/css',
    js: 'text/javascript',
    mjs: 'text/javascript',
    svg: 'image/svg+xml',
    json: 'application/json',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    webp: 'image/webp',
    png: 'image/png',
    avif: 'image/avif',
    gif: 'image/gif',
    woff2: 'font/woff2',
    woff: 'font/woff',
    ttf: 'font/ttf',
    mp4: 'video/mp4',
    webm: 'video/webm',
    mp3: 'audio/mpeg',
    ico: 'image/x-icon',
    wav: 'audio/wav',
  }[ext]
  if (!type) return res.writeHead(404).end()
  res.setHeader('Content-Type', type)
  if (ext !== 'html') res.setHeader('Cache-Control', 'public, max-age=1800')
  if (work && file === 'anime/examples/auto-layout/cards/index.js') {
    const code = fs.readFileSync(target, 'utf8')
    return res.end(
      code.replace(
        'https://picsum.photos/400/300?random=${i}',
        "/art/${['forma','interior','sonic','lumen'][i%4]}.webp",
      ),
    )
  }
  if (work && ext === 'html')
    return res.end(adjust(fs.readFileSync(target, 'utf8'), parts[0]))
  const f = fs.createReadStream(target)
  f.on('error', () => res.destroy())
  f.pipe(res)
}
export function preview(req, res) {
  try {
    const host = process.env.STUDIO_PREVIEW_ORIGIN || 'http://127.0.0.1:4291',
      url = decodeURIComponent(new URL(req.url, host).pathname)
    if (!canServeAsset('preview',url)) return res.writeHead(404).end()
    if (req.headers.host !== '127.0.0.1:4291') return res.writeHead(403).end()
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader(
      'Content-Security-Policy',
      `default-src 'none'; img-src ${host} data: blob:; media-src ${host} blob:; script-src ${host} 'unsafe-inline' 'unsafe-eval'; style-src ${host} 'unsafe-inline'; font-src ${host} data:; connect-src ${host}; base-uri 'none'; frame-ancestors ${process.env.STUDIO_ORIGIN || 'http://127.0.0.1:4290'}; form-action 'none'`,
    )
    if(url.startsWith('/seven/')&&!fs.existsSync('data/portable.json') && (!process.env.STUDIO_ORIGIN || process.env.STUDIO_ORIGIN==='http://127.0.0.1:4290'))return stream((process.env.STUDIO_LIBRARY||'./library')+'/round7/public',url.slice(6),res);
    if (url.startsWith('/work/'))
      return stream('sources', url.slice(6), res, true)
    if (
      url.startsWith('/deps/') &&
      Object.values(local).some((p) =>
        url.slice(6).startsWith(p.split('/')[0] + '/'),
      )
    )
      return stream('node_modules', url.slice(6), res)
    if (url.startsWith('/art/')) return stream('public/art', url.slice(5), res)
    res.writeHead(404).end()
  } catch {
    res.writeHead(400).end()
  }
}
