/**
 * 热重载标签顺序回归测试（需要配合宿主侧停用/启用插件操作）。
 *
 * 用法：
 *   1. 启动本脚本（后台运行），它会打开页面并等待 /tmp/dskm-hmr/toggled
 *   2. 在宿主停用再启用本插件后，创建 /tmp/dskm-hmr/toggled
 *   3. 脚本在不刷新页面的情况下断言标签顺序仍为 已安装 → 连接器 → 技能 → 发现
 */
import { chromium } from '/Users/felix/git/resume-convert-desk/node_modules/playwright-core/index.mjs'
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs'
import assert from 'node:assert/strict'

const DIR = '/tmp/dskm-hmr'
rmSync(DIR, { recursive: true, force: true })
mkdirSync(DIR, { recursive: true })
const log = readFileSync('/Users/felix/.dsh/logs/dsh-web-3080.log', 'utf8')
const tok = [...log.matchAll(/token=([A-Za-z0-9_\-]+)/g)].pop()[1]
const browser = await chromium.launch({
  headless: true,
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
})
const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, locale: 'zh-CN' })
const page = await context.newPage()
const errors = []
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text().slice(0, 400)) })

const readTabs = async () => page.locator('[role="tab"]').evaluateAll((els) => els.map((e) => e.textContent.trim()).filter((t) => ['已安装', '连接器', '技能', '发现'].includes(t)))
const waitFor = async (predicate, timeoutMs = 15000) => {
  const started = Date.now()
  while (Date.now() - started < timeoutMs) {
    if (await predicate()) return true
    await page.waitForTimeout(120)
  }
  return false
}

try {
  await page.goto('http://127.0.0.1:3080/?token=' + encodeURIComponent(tok), { waitUntil: 'domcontentloaded', timeout: 30000 })
  await page.waitForTimeout(2600)
  await page.getByText('插件', { exact: true }).first().click()
  await page.waitForTimeout(1400)
  // 给窗口打标记：若页面被刷新，标记会丢失
  await page.evaluate(() => { window.__dskmNoRefreshMarker = 'kept' })
  const initial = await readTabs()
  console.log('initial order:', initial.join(' | '))
  assert.deepEqual(initial, ['已安装', '连接器', '技能', '发现'])

  writeFileSync(DIR + '/ready', '1')
  const gotSignal = await waitFor(() => existsSync(DIR + '/toggled'), 30000)
  assert.ok(gotSignal, '未收到 toggled 信号')
  // 停用再启用后，等待客户端热重载重新登记标签
  await page.waitForTimeout(2500)
  const after = await readTabs()
  console.log('after disable+enable (no refresh):', after.join(' | '))
  assert.deepEqual(after, ['已安装', '连接器', '技能', '发现'])
  const marker = await page.evaluate(() => window.__dskmNoRefreshMarker)
  assert.equal(marker, 'kept', '页面不应被刷新')
  // 技能标签仍能正常打开
  await page.getByRole('tab', { name: '技能' }).click()
  await page.waitForTimeout(1200)
  assert.equal(await page.locator('[data-dsh-skill-manager="true"]').count(), 1)
  console.log('HMR TAB ORDER TEST OK; page refreshed: false; errors:', errors.slice(0, 5))
  assert.deepEqual(errors, [])
  writeFileSync(DIR + '/done', 'ok')
} catch (error) {
  console.log('HMR TAB ORDER TEST FAILED:', error.message)
  writeFileSync(DIR + '/done', 'fail: ' + error.message)
  process.exitCode = 1
} finally {
  await browser.close()
}
