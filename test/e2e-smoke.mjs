/**
 * 端到端冒烟测试（headless Chrome）。
 * 用法：node test/e2e-smoke.mjs [--mutate]
 * 读取 ~/.dsh/logs/dsh-web-3080.log 中最新 token，打开本机 3080 端口。
 */
import { chromium } from '/Users/felix/git/resume-convert-desk/node_modules/playwright-core/index.mjs'
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'

const mutate = process.argv.includes('--mutate')
const outDir = '/tmp/dskm-test'
mkdirSync(outDir, { recursive: true })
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

try {
  await page.goto('http://127.0.0.1:3080/?token=' + encodeURIComponent(tok), { waitUntil: 'domcontentloaded', timeout: 30000 })
  await page.waitForTimeout(3000)
  console.log('title:', await page.title())

  // 打开侧栏「插件」
  const pluginsEntry = page.getByText('插件', { exact: true }).first()
  await pluginsEntry.click({ timeout: 10000 })
  await page.waitForTimeout(1800)
  console.log('after plugins click, buttons:', (await page.locator('button').allTextContents()).map((s) => s.trim().replace(/\s+/g, ' ')).filter(Boolean).slice(0, 25))

  // 点击「技能」标签
  const skillsTab = page.getByRole('tab', { name: '技能' })
  console.log('skills tab count:', await skillsTab.count())
  await skillsTab.first().click({ timeout: 8000 })
  await page.waitForTimeout(1800)
  console.log('root present:', await page.locator('[data-dsh-skill-manager="true"]').count())
  console.log('segments:', await page.locator('.dskm-seg').allTextContents())
  console.log('filter chips:', await page.locator('.dskm-chip').allTextContents())
  console.log('rows count:', await page.locator('.dskm-item').count())
  await page.screenshot({ path: outDir + '/skills-all.png' })

  // 自动刷新：页面外新增 / 删除技能，窗口重新获得焦点后列表自动更新（不点刷新）
  const autoDir = '/Users/felix/.dsh/skills/dsh-skill-manager-autorefresh-test'
  try {
    mkdirSync(autoDir, { recursive: true })
    writeFileSync(autoDir + '/SKILL.md', '---\nname: dsh-skill-manager-autorefresh-test\ndescription: Auto refresh probe\n---\n\n# Auto refresh\n')
    await page.evaluate(() => window.dispatchEvent(new Event('focus')))
    await page.waitForFunction(() => document.querySelector('[data-skill-name="dsh-skill-manager-autorefresh-test"]') !== null, null, { timeout: 6000 })
    console.log('auto refresh add ok: new skill appeared on focus')
    rmSync(autoDir, { recursive: true, force: true })
    await page.evaluate(() => window.dispatchEvent(new Event('focus')))
    await page.waitForFunction(() => document.querySelector('[data-skill-name="dsh-skill-manager-autorefresh-test"]') === null, null, { timeout: 6000 })
    console.log('auto refresh remove ok: deleted skill disappeared on focus')
  } finally {
    if (existsSync(autoDir)) rmSync(autoDir, { recursive: true, force: true })
  }

  if (!mutate) {
    // 全部视图：应按系统级 / 用户级 / 项目级分组，项目级内再按工作区分组
    const allLevels = await page.locator('.dskm-level').evaluateAll((els) => els.map((el) => ({ level: el.getAttribute('data-level'), groups: el.querySelectorAll('.dskm-ws-group').length })))
    console.log('all groups:', JSON.stringify(allLevels))
    assert.deepEqual(allLevels.map((g) => g.level), ['system', 'user', 'project'])
    assert.ok(allLevels[2].groups >= 2, 'project level should be grouped by workspace')

    // 项目筛选：每个工作区一个分组，带工作区名 / 路径 / 数量
    await page.locator('.dskm-seg[data-level="project"]').click()
    await page.waitForTimeout(400)
    const wsGroups = await page.locator('.dskm-ws-group').evaluateAll((els) => els.map((el) => ({
      workspace: el.getAttribute('data-workspace'),
      name: el.querySelector('.dskm-ws-name')?.textContent || '',
      rows: el.querySelectorAll('.dskm-item').length,
    })))
    console.log('project workspace groups:', JSON.stringify(wsGroups))
    assert.ok(wsGroups.length >= 2, 'expected at least two workspace groups')
    assert.ok(wsGroups.every((g) => g.workspace && g.name && g.rows > 0))
    assert.equal(wsGroups.reduce((n, g) => n + g.rows, 0), await page.locator('.dskm-item').count())
    await page.screenshot({ path: outDir + '/skills-project-grouped.png' })

    // 工作区下拉筛选：选中某个工作区后只显示该工作区的技能
    const firstWorkspace = wsGroups[0].workspace
    await page.locator('#dskm-ws-select').selectOption(firstWorkspace)
    await page.waitForTimeout(400)
    const filtered = await page.locator('.dskm-item').evaluateAll((els) => els.map((el) => el.getAttribute('data-workspace')))
    console.log('workspace filter:', firstWorkspace, 'rows:', filtered.length)
    assert.equal(filtered.length, wsGroups[0].rows)
    assert.ok(filtered.every((w) => w === firstWorkspace))
    // 打开详情后切换工作区：旧明细应关闭
    await page.locator('.dskm-item').first().click()
    await page.waitForTimeout(700)
    assert.equal(await page.locator('.dskm-detail').count(), 1)
    // 再次点击已选中的技能行：详情收起；再点恢复
    await page.locator('.dskm-item[data-active="true"]').click()
    await page.waitForTimeout(250)
    assert.equal(await page.locator('.dskm-detail').count(), 0)
    await page.locator('.dskm-item').first().click()
    await page.waitForTimeout(700)
    assert.equal(await page.locator('.dskm-detail').count(), 1)
    console.log('row click toggles detail ok')
    await page.locator('#dskm-ws-select').selectOption('all')
    await page.waitForTimeout(400)
    assert.equal(await page.locator('.dskm-detail').count(), 0)
    console.log('detail cleared on workspace switch')

    // 只读检查：切到系统级并点第一个技能
    await page.locator('.dskm-seg[data-level="system"]').click()
    await page.waitForTimeout(300)
    console.log('system rows:', await page.locator('.dskm-item').count())
    await page.locator('.dskm-item').first().click()
    await page.waitForTimeout(1000)
    console.log('detail name:', await page.locator('.dskm-detail-name').textContent())
    console.log('readonly hint:', await page.locator('.dskm-hint').allTextContents())
    // 阅读模式：默认渲染 Markdown（标题 h1），不显示 frontmatter
    const reading = page.locator('.dskm-reading[data-mode="reading"]')
    console.log('reading h1:', await reading.locator('h1').first().textContent().catch(() => '(none)'))
    console.log('reading text len:', (await reading.innerText()).length)
    assert.ok(await reading.locator('h1').count() > 0, 'reading mode should render markdown headings')
    assert.ok(!(await reading.innerText()).includes('name: brainstorming'), 'reading mode should hide frontmatter')
    await page.screenshot({ path: outDir + '/skills-system-detail.png' })
    // 切到 Markdown 原文
    await page.locator('[data-mode-tab="markdown"]').click()
    await page.waitForTimeout(300)
    const raw = page.locator('.dskm-pre[data-mode="markdown"]')
    assert.equal(await raw.count(), 1)
    const rawText = await raw.textContent()
    assert.ok(rawText.includes('name: brainstorming'), 'markdown mode should show frontmatter')
    await page.screenshot({ path: outDir + '/skills-system-markdown.png' })
    // 切回阅读
    await page.locator('[data-mode-tab="reading"]').click()
    await page.waitForTimeout(300)
    assert.ok(await page.locator('.dskm-reading h1').count() > 0, 'reading mode should come back')
    console.log('mode toggle ok')
    // 切换技能级别：详情应关闭
    await page.locator('.dskm-seg[data-level="user"]').click()
    await page.waitForTimeout(400)
    assert.equal(await page.locator('.dskm-detail').count(), 0)
    console.log('detail cleared on level switch')
    // 搜索词把选中项过滤掉：详情也应关闭
    await page.locator('.dskm-seg[data-level="system"]').click()
    await page.waitForTimeout(300)
    await page.locator('.dskm-item').first().click()
    await page.waitForTimeout(700)
    assert.equal(await page.locator('.dskm-detail').count(), 1)
    await page.locator('.dskm-search').fill('zzz-no-such-skill-zzz')
    await page.waitForTimeout(400)
    assert.equal(await page.locator('.dskm-detail').count(), 0)
    console.log('detail cleared when filtered out by search')
    // 空态提供「清除筛选」入口
    assert.equal(await page.locator('[data-action="clear-filters"]').count(), 1)
    await page.locator('[data-action="clear-filters"]').click()
    await page.waitForTimeout(400)
    assert.equal(await page.locator('.dskm-search').inputValue(), '')
    assert.equal(await page.locator('.dskm-seg[data-level="all"]').getAttribute('data-active'), 'true')
    assert.equal(await page.locator('.dskm-item').count(), 80)
    console.log('clear filters works')
  } else {
    // 在用户级创建临时技能后走真实 UI 的启停 / 编辑 / 删除
    await page.locator('.dskm-seg[data-level="user"]').click()
    await page.waitForTimeout(400)
    await page.locator('.dskm-search').fill('dsh-skill-manager-smoke-test')
    await page.waitForTimeout(400)
    const item = page.locator('.dskm-item[data-skill-name="dsh-skill-manager-smoke-test"]')
    console.log('smoke item count:', await item.count())
    await item.first().click()
    await page.waitForTimeout(800)
    await page.screenshot({ path: outDir + '/smoke-detail-before.png' })

    // 停用
    await page.locator('[data-action="toggle"]').click()
    await page.waitForTimeout(900)
    console.log('after disable notice:', await page.locator('.dskm-notice').last().textContent())
    console.log('after disable badge:', await page.locator('.dskm-detail-head .dskm-badge').last().textContent())
    // 停用项沉底：清空搜索后，用户级列表里所有启用项都应排在停用项之前
    await page.locator('.dskm-search').fill('')
    await page.waitForTimeout(450)
    const flags = await page.locator('.dskm-item[data-skill-level="user"]').evaluateAll((els) => els.map((el) => ({ name: el.getAttribute('data-skill-name'), disabled: el.getAttribute('data-disabled') === 'true' })))
    const firstDisabled = flags.findIndex((f) => f.disabled)
    assert.ok(firstDisabled > 0, 'disabled skill should not be first while enabled skills exist')
    assert.ok(flags.slice(firstDisabled).every((f) => f.disabled), 'disabled skills should sink to bottom')
    assert.ok(flags.some((f) => f.name === 'dsh-skill-manager-smoke-test' && f.disabled && flags.indexOf(f) >= firstDisabled))
    console.log('disabled skill sinks to bottom ok; user rows:', flags.length, 'first disabled index:', firstDisabled)
    const userCountText = await page.locator('.dskm-level[data-level="user"] .dskm-section-count').first().textContent()
    assert.match(userCountText, /停用/)
    console.log('user group count:', userCountText.trim())
    // 启用
    await page.locator('[data-action="toggle"]').click()
    await page.waitForTimeout(900)
    console.log('after enable badge:', await page.locator('.dskm-detail-head .dskm-badge').last().textContent())

    // 编辑
    await page.locator('[data-action="edit"]').click()
    await page.waitForTimeout(300)
    const ta = page.locator('[data-skill-editor="true"]')
    const original = await ta.inputValue()
    const editedDraft = original.replace('Smoke original description', 'Smoke edited description').replace('临时 UI 冒烟技能。', '临时 UI 冒烟技能（草稿预览）。')
    await ta.fill(editedDraft)
    // 编辑态只保留保存 / 取消 两个动作，DOM 焦点顺序一致
    const editActions = await page.locator('.dskm-actions-left [data-action]').evaluateAll((els) => els.map((el) => el.getAttribute('data-action')))
    assert.deepEqual(editActions, ['save', 'cancel'])
    console.log('edit actions order ok:', editActions.join(','))
    // 有未保存修改时输入会过滤掉当前技能的搜索词：同样先确认，继续编辑则不改搜索词
    await page.locator('.dskm-search').fill('zzz-nomatch')
    await page.waitForTimeout(300)
    assert.equal(await page.locator('[data-action="discard-changes"]').count(), 1)
    await page.locator('[data-action="keep-editing"]').click()
    await page.waitForTimeout(300)
    assert.equal(await page.locator('.dskm-search').inputValue(), '')
    assert.equal(await page.locator('[data-skill-editor="true"]').inputValue(), editedDraft)
    console.log('keep editing preserves draft on search attempt')
    // 有未保存修改时切换级别：弹出确认，选择「继续编辑」保留草稿与当前筛选
    await page.locator('.dskm-seg[data-level="project"]').click()
    await page.waitForTimeout(350)
    assert.equal(await page.locator('[data-action="discard-changes"]').count(), 1)
    assert.equal(await page.locator('[data-skill-editor="true"]').inputValue(), editedDraft)
    assert.equal(await page.locator('.dskm-seg[data-level="user"]').getAttribute('data-active'), 'true')
    console.log('draft guard shown on level switch')
    await page.locator('[data-action="keep-editing"]').click()
    await page.waitForTimeout(300)
    assert.equal(await page.locator('[data-action="discard-changes"]').count(), 0)
    assert.equal(await page.locator('[data-skill-editor="true"]').inputValue(), editedDraft)
    console.log('keep editing preserves draft and filter')
    // 编辑中切到阅读模式：预览未保存草稿，不丢失编辑内容
    await page.locator('[data-mode-tab="reading"]').click()
    await page.waitForTimeout(300)
    assert.equal(await page.locator('.dskm-reading').count(), 1)
    assert.match(await page.locator('.dskm-hint').last().textContent(), /预览/)
    assert.match(await page.locator('.dskm-reading').innerText(), /草稿预览/)
    console.log('draft preview ok')
    await page.locator('[data-mode-tab="markdown"]').click()
    await page.waitForTimeout(250)
    assert.match(await page.locator('[data-skill-editor="true"]').inputValue(), /Smoke edited description/)
    await page.locator('[data-action="save"]').click()
    await page.waitForTimeout(1200)
    console.log('after save notice:', await page.locator('.dskm-notice').last().textContent())
    console.log('detail desc:', await page.locator('.dskm-detail-desc').textContent())

    // 再次编辑 -> 切项目筛选 -> 确认放弃：详情关闭、筛选切换，未保存内容不落盘
    await page.locator('[data-action="edit"]').click()
    await page.waitForTimeout(300)
    const ta2 = page.locator('[data-skill-editor="true"]')
    await ta2.fill((await ta2.inputValue()) + '\nDISCARD-ME\n')
    await page.locator('.dskm-seg[data-level="project"]').click()
    await page.waitForTimeout(350)
    assert.equal(await page.locator('[data-action="discard-changes"]').count(), 1)
    await page.locator('[data-action="discard-changes"]').click()
    await page.waitForTimeout(500)
    assert.equal(await page.locator('.dskm-detail').count(), 0)
    assert.equal(await page.locator('.dskm-seg[data-level="project"]').getAttribute('data-active'), 'true')
    const onDisk = readFileSync('/Users/felix/.dsh/skills/dsh-skill-manager-smoke-test/SKILL.md', 'utf8')
    assert.ok(!onDisk.includes('DISCARD-ME'))
    assert.ok(onDisk.includes('Smoke edited description'))
    console.log('discard changes works; unsaved edits not written')

    // 回到用户级重新打开该技能，继续删除确认测试
    await page.locator('.dskm-seg[data-level="user"]').click()
    await page.waitForTimeout(350)
    await page.locator('.dskm-search').fill('dsh-skill-manager-smoke-test')
    await page.waitForTimeout(350)
    await page.locator('.dskm-item[data-skill-name="dsh-skill-manager-smoke-test"]').click()
    await page.waitForTimeout(700)
    assert.equal(await page.locator('.dskm-detail').count(), 1)

    // 删除：先出现确认框，取消；再确认
    await page.locator('[data-action="delete"]').click()
    await page.waitForTimeout(300)
    console.log('confirm visible:', await page.locator('[data-action="confirm-delete"]').count())
    await page.screenshot({ path: outDir + '/smoke-confirm-delete.png' })
    await page.locator('[data-action="cancel-delete"]').click()
    await page.waitForTimeout(200)
    await page.locator('[data-action="delete"]').click()
    await page.locator('[data-action="confirm-delete"]').click()
    await page.waitForTimeout(1200)
    console.log('after delete notice:', await page.locator('.dskm-notice').last().textContent())
    console.log('detail pane count after delete:', await page.locator('.dskm-detail').count())
    assert.equal(await page.locator('.dskm-detail').count(), 0)
    await page.screenshot({ path: outDir + '/skills-after-delete.png' })
  }
} catch (error) {
  console.log('E2E FAILED:', error.message)
  await page.screenshot({ path: outDir + '/failed.png' }).catch(() => {})
  process.exitCode = 1
} finally {
  console.log('errors:', errors.slice(0, 12))
  await browser.close()
}
