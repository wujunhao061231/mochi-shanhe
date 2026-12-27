import { createServer } from 'node:http'
import { createReadStream, existsSync } from 'node:fs'

const port = Number(process.env.PORT || 60687)
const game = 'dist/mochi-shanhe.html'
const demo = 'dist/huifeng.html'
if (!existsSync(game) || !existsSync(demo)) await import('./build.mjs')
const routes = new Map([['/', game], ['/game', game], ['/game/', game],
  ['/huifeng', demo], ['/huifeng/', demo]])
createServer((req, res) => {
  const file = routes.get(req.url.split('?')[0])
  if (!file || !existsSync(file)) return res.writeHead(404).end()
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end()
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
  if (req.method === 'HEAD') return res.end()
  const stream = createReadStream(file)
  res.on('close', () => stream.destroy())
  stream.on('error', err => res.destroy(err)).pipe(res)
}).listen(port, '127.0.0.1', () => {
  console.log('墨驰山河    http://127.0.0.1:' + port + '/game/')
  console.log('回锋试车场  http://127.0.0.1:' + port + '/huifeng/')
})
