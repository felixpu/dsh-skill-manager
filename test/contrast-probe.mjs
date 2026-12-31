/**
 * 对比度探针：用 headless Chrome 打开本机 DSH 插件页，打印亮 / 暗主题下
 * 各文案与面板底色的对比度，并截图到 /tmp/dskm-design。
 */
import { chromium } from '/Users/felix/git/resume-convert-desk/node_modules/playwright-core/index.mjs'
import { readFileSync } from 'node:fs'
const log = readFileSync('/Users/felix/.dsh/logs/dsh-web-3080.log', 'utf8')
const tok = [...log.matchAll(/token=([A-Za-z0-9_\-]+)/g)].pop()[1]
const browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-sandbox', '--disable-gpu'] })
const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 }, locale: 'zh-CN' })
const page = await ctx.newPage()
await page.goto('http://127.0.0.1:3080/?token=' + encodeURIComponent(tok), { waitUntil: 'domcontentloaded', timeout: 30000 })
await page.waitForTimeout(2500)
await page.getByText('插件', { exact: true }).first().click()
await page.waitForTimeout(1200)
await page.getByRole('tab', { name: '技能' }).click()
await page.waitForTimeout(1200)
await page.locator('.dskm-item').first().click()
await page.waitForTimeout(1000)
function parse(c) {
  const m = c.match(/rgba?\(([^)]+)\)/)
  if (!m) return [0,0,0,1]
  const p = m[1].split(',').map(Number)
  return [p[0], p[1], p[2], p[3] ?? 1]
}
function lum(c) { const f = c.slice(0,3).map(v => { v/=255; return v<=0.03928? v/12.92 : Math.pow((v+0.055)/1.055,2.4) }); return 0.2126*f[0]+0.7152*f[1]+0.0722*f[2] }
function ratio(fg, bg) { const a = lum(parse(fg)), b = lum(parse(bg)); const hi=Math.max(a,b), lo=Math.min(a,b); return ((hi+0.05)/(lo+0.05)).toFixed(2) }
for (const dark of [false, true]) {
  await page.evaluate((d) => { if (d) document.body.setAttribute('data-ds-dark-theme',''); else document.body.removeAttribute('data-ds-dark-theme') }, dark)
  await page.waitForTimeout(300)
  const res = await page.evaluate(() => {
    const g = (sel, pseudo) => { const el = document.querySelector(sel); return el ? getComputedStyle(el, pseudo || null).color : null }
    const bgOf = (sel) => { const el = document.querySelector(sel); return el ? getComputedStyle(el).backgroundColor : null }
    return {
      bgBase: getComputedStyle(document.body).backgroundColor,
      panelBg: bgOf('.dskm-detail') || '',
      mainBg: getComputedStyle(document.querySelector('.dskm-root').parentElement).backgroundColor,
      title: g('.dskm-detail-name'), body: g('.dskm-reading'), desc: g('.dskm-detail-desc'), hint: g('.dskm-hint'),
      itemDesc: g('.dskm-item-desc'), sectionCount: g('.dskm-section-count'), metaKey: g('.dskm-meta-key'), metaVal: g('.dskm-meta-val'),
      seg: g('.dskm-seg[data-active="false"]'), segActive: g('.dskm-seg[data-active="true"]'), search: g('.dskm-search'),
      placeholderColor: (() => { const el = document.querySelector('.dskm-search'); return el ? getComputedStyle(el, '::placeholder').color : null })(),
      vtab: g('.dskm-vtab[data-active="false"]'), vtabActive: g('.dskm-vtab[data-active="true"]'),
      badgeBg: bgOf('.dskm-badge'), badgeColor: g('.dskm-badge'),
    }
  })
  console.log('\n====', dark ? 'DARK' : 'LIGHT', '====')
  for (const [k, v] of Object.entries(res)) {
    if (!v) continue
    if (k === 'bgBase' || k === 'panelBg' || k === 'mainBg' || k === 'badgeBg' || k === 'placeholderColor') { console.log(k, v); continue }
    console.log(k.padEnd(14), v, 'vs panel', ratio(v, res.panelBg), 'vs body', ratio(v, res.bgBase))
  }
  await page.screenshot({ path: '/tmp/dskm-design/skills-' + (dark ? 'dark' : 'light') + '.png' })
}
await browser.close()
