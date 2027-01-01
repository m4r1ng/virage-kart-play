// This launcher is only used by the local Windows package.
const { execFile } = require('node:child_process')
const { join } = require('node:path')
const lan = process.env.HOST === '0.0.0.0'
process.env.HOST = lan ? '0.0.0.0' : '127.0.0.1'
process.env.PORT = lan ? '8080' : '8087'
require('./dist/server.cjs')

if (process.platform === 'win32' && process.env.VIRAGE_CHECK !== '1' && process.env.VIRAGE_NO_OPEN !== '1') {
  const url = lan ? 'http://127.0.0.1:8080/' : 'http://127.0.0.1:8087/'
  const hint = () => console.log('Open this address in your browser ' + url)
  setImmediate(async () => {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(4000), redirect: 'error' })
      if (!response.ok || response.headers.get('x-virage-build') !== '2.0.6-' + process.env.HOST) return hint()
      await response.text()
      const cmd = join(process.env.SystemRoot, 'System32', 'cmd.exe')
      execFile(cmd, ['/d', '/c', 'start', url], { windowsHide: true }, error => { if (error) hint() })
    } catch { hint() }
  })
}
