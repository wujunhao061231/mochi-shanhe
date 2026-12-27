import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { fields } from '../src/fieldBank.js'
import { values } from '../src/comparison.js'
import { CARS, COURSES } from '../src/data.js'

const read = file => fs.readFileSync(file, 'utf8')
const dev = process.argv.includes('--dev')
const music = process.argv.includes('--music')
const types = {
  webp: 'image/webp', png: 'image/png', woff2: 'font/woff2',
  ogg: 'audio/ogg', mp4: 'video/mp4', mp3: 'audio/mpeg'
}
const data = {}
function embed(file) {
  const { name, ext } = path.parse(file)
  const type = types[ext.slice(1)]
  if (!type) return
  if (data[name]) throw Error('重复素材名 ' + name)
  data[name] = 'data:' + type + ';base64,' + fs.readFileSync(file, 'base64')
}

// 每卷都用改造后的地形、题图和实拍预览。缺少素材时在打包阶段报错。
for (const file of fs.readdirSync('assets').sort()) {
  if (!/^(lobby|theme\d+)\.mp3$/i.test(file)) embed('assets/' + file)
}
for (const id of COURSES.keys()) {
  for (const prefix of ['contour', 'viewpoint', 'scene', 'tour', 'road', 'timber', 'sky', 'folio']) {
    if (!data[prefix + id]) throw Error('缺少画卷素材 ' + prefix + id)
  }
}
for (const key of ['land', 'desk', 'contacts', 'pulse', 'sluice']) {
  if (!data[key]) throw Error('缺少音效 ' + key)
}
// 只有本地明确指定 --music 才嵌入自备配乐，常规构建始终可以公开分享。
if (music) {
  const tracks = ['lobby', ...COURSES.map((_, id) => 'theme' + id)]
  for (const id of tracks) {
    const file = 'local-music/' + id + '.mp3'
    if (fs.existsSync(file)) embed(file)
  }
  if (!tracks.some(id => data[id])) throw Error('请先将自备配乐放入 local-music/')
}

// 校验环境声采样索引与音频长度。
for (const [, name, op] of read('src/soundfields.js').matchAll(/\b(?:loop|voice)\(['"](\w+)['"]\s*([,+])/g)) {
  const found = op === '+' ? Object.keys(fields).some(key => key.startsWith(name)) : Object.hasOwn(fields, name)
  if (!found) throw Error('缺少环境音采样 ' + name)
}
const end = Math.max(...Object.values(fields).map(([s, d]) => s + d))
if (fs.statSync('assets/land.mp3').size < end * 20000) throw Error('land.mp3 不完整')

// 用游戏物理实测车库数据，避免展示数值与驾驶表现脱节。
const readings = CARS.map((car, id) => {
  const tests = values(id)
  if (tests.length !== 4 || !tests.every(([, v, , w]) => Number.isFinite(v) && Number.isFinite(w))
      || tests[1][1] < .28 || tests[1][1] >= 15) throw Error('车库数据异常 ' + car.name)
  return tests
})
const notices = ['LICENSE', 'THIRD_PARTY_NOTICES.md', ...fs.readdirSync('licenses').sort()
  .filter(file => file.endsWith('.txt')).map(file => 'licenses/' + file)].map(read).join('\n\n')

async function pack(practice) {
  const src = practice ? 'src/white/' : 'src/'
  const js = (await build({
    entryPoints: [src + 'main.js'], minify: !dev, write: false, bundle: true,
    format: 'iife', charset: 'utf8', target: 'es2020', legalComments: 'none',
    define: { __DEV__: String(dev), __GARAGE__: JSON.stringify(practice ? [] : readings) }
  })).outputFiles[0].text
  const css = (read(src + 'style.css') + (practice ? '' : '\n' + read('src/lobby.css')))
    .replace(/\$asset\((\w+)\)/g, (_, id) => {
      if (!data[id]) throw Error('缺少样式素材 ' + id)
      return data[id]
    })
  const assets = practice ? { pulse: data.pulse } : data
  const code = 'const ASSET=' + JSON.stringify(assets) + ';\n' + js
  const html = read(src + 'index.html')
    .replace('/*CSS*/', () => css)
    .replace('/*JS*/', () => code.replace(/<\/script/gi, '<\\/script'))
    .replace('<!--LICENSE-->', () => '<!--\n' + notices + '\n-->')
  const out = 'dist/' + (practice ? 'huifeng' : music ? 'mochi-shanhe-local' : 'mochi-shanhe') + '.html'
  fs.writeFileSync(out + '.part', html)
  fs.renameSync(out + '.part', out)
  console.log(out, (Buffer.byteLength(html) / 1048576).toFixed(2), 'MiB')
}
fs.mkdirSync('dist', { recursive: true })
await pack(false)
await pack(true)
