/**
 * 宿主半身单元测试：不启动 DSH，用伪造的 ctx 与临时家目录/工作区验证扫描与 CRUD。
 * 运行：node test/host.test.mjs
 */
import { mkdirSync, writeFileSync, readFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { SkillManagerGateway, MANIFEST } from '../lib/index.js'

const base = mkdtempSync(join(tmpdir(), 'dskm-host-test-'))
const home = join(base, 'home')
const ws = join(base, 'ws')
process.env.DSH_HOME = join(home, '.dsh')
process.env.DSH_AGENTS_HOME = join(home, '.agents')

try {
  const userRoot = join(home, '.dsh', 'skills')
  const projRoot = join(ws, '.dsh', 'skills')
  mkdirSync(join(userRoot, 'alpha'), { recursive: true })
  mkdirSync(join(userRoot, 'group', 'beta'), { recursive: true })
  mkdirSync(join(projRoot, 'proj-one'), { recursive: true })
  mkdirSync(join(projRoot, 'proj-off'), { recursive: true })
  writeFileSync(join(userRoot, 'alpha', 'SKILL.md'), '---\nname: alpha\ndescription: Alpha skill\n---\n\n# Alpha body\n')
  writeFileSync(join(userRoot, 'group', 'beta', 'SKILL.md'), '---\nname: beta\ndescription: Beta nested\ndisable-model-invocation: true\n---\nBeta body\n')
  writeFileSync(join(userRoot, 'flat-one.md'), '---\nname: flat-one\ndescription: Flat skill\n---\nFlat body\n')
  writeFileSync(join(userRoot, 'off-one.md.disabled'), '---\nname: off-one\ndescription: Disabled flat\n---\nOff body\n')
  writeFileSync(join(projRoot, 'proj-one', 'SKILL.md'), '---\nname: proj-one\ndescription: Project skill\n---\nProject body\n')
  writeFileSync(join(projRoot, 'proj-off', 'SKILL.md.disabled'), '---\nname: proj-off\ndescription: Disabled project\n---\nProject off body\n')
  writeFileSync(join(userRoot, 'notaskill.txt'), 'x')
  mkdirSync(join(userRoot, 'empty-dir'), { recursive: true })

  const regSkills = [
    { name: 'bundled-x', description: 'Bundled one', source: 'bundled', provider: 'filesystem', invocation: { modelInvocable: true, userInvocable: true } },
    { name: 'runtime-x', description: 'Runtime one', source: 'runtime', provider: 'runtime', invocation: { modelInvocable: true, userInvocable: true } },
  ]
  const ctx = {
    skills: {
      list: async () => regSkills,
      get: async (name) => {
        const s = regSkills.find((x) => x.name === name)
        return s ? { ...s, content: 'Content of ' + name } : undefined
      },
    },
    // 模拟 DSH 0.4+ 的 WorkspaceRegistry：无 path / status()，主目录走 environments.mainDirectory。
    get: (k) => (k === 'workspaceRegistry' ? {
      environments: { mainDirectory: (id) => { if (id !== 'env-demo') throw new Error('missing env'); return ws } },
      list: () => [{ defaultEnvironmentId: 'env-demo', title: 'Demo WS', sessionIds: ['s1'] }],
    } : undefined),
  }
  const gw = Object.create(SkillManagerGateway.prototype)
  gw.ctx = ctx

  assert.equal(MANIFEST.invocations.length, 6)
  assert.equal(typeof MANIFEST.invocations[0].result.create, 'function')

  // list：三级归位 + 停用条目 + 缺失目录容错
  const res = await gw.list()
  const find = (name, level) => res.skills.find((s) => s.name === name && s.level === level)
  assert.equal(res.workspaces.length, 1)
  assert.equal(find('alpha', 'user')?.enabled, true)
  assert.equal(find('alpha', 'user')?.root, userRoot)
  assert.equal(find('beta', 'user')?.modelInvocable, false)
  assert.equal(find('flat-one', 'user')?.enabled, true)
  assert.equal(find('off-one', 'user')?.enabled, false)
  assert.equal(find('proj-one', 'project')?.workspace, ws)
  assert.equal(find('proj-off', 'project')?.enabled, false)
  assert.equal(find('bundled-x', 'system')?.readOnly, true)
  assert.equal(find('runtime-x', 'system')?.readOnly, true)
  assert.equal(res.skills.some((s) => s.name === 'empty-dir' || s.name === 'notaskill.txt'), false)
  // 排序：系统 → 用户 → 项目
  assert.deepEqual([...new Set(res.skills.map((s) => s.level))], ['system', 'user', 'project'])

  // detail
  let d = await gw.detail('bundled-x', 'system')
  assert.equal(d.skill.content, 'Content of bundled-x')
  d = await gw.detail('alpha', 'user', userRoot)
  assert.equal(d.skill.level, 'user')
  assert.match(d.skill.content, /Alpha body/)

  // 系统级只读 / 错误根目录
  await assert.rejects(() => gw.setEnabled('bundled-x', 'system', undefined, false), /只读/)
  await assert.rejects(() => gw.detail('alpha', 'user', ws), /不在指定根目录/)

  // 启停：目录束 + 单文件
  let r = await gw.setEnabled('alpha', 'user', userRoot, false)
  assert.deepEqual(r, { name: 'alpha', enabled: false })
  assert.equal(existsSync(join(userRoot, 'alpha', 'SKILL.md.disabled')), true)
  assert.equal(existsSync(join(userRoot, 'alpha', 'SKILL.md')), false)
  r = await gw.setEnabled('alpha', 'user', userRoot, true)
  assert.equal(r.enabled, true)
  r = await gw.setEnabled('off-one', 'user', userRoot, true)
  assert.equal(r.enabled, true)
  assert.equal(existsSync(join(userRoot, 'off-one.md')), true)

  // 编辑：合法写入、改名拒绝、非法 frontmatter 拒绝
  const newText = '---\nname: alpha\ndescription: Alpha updated\n---\n\n# New body\n'
  r = await gw.update('alpha', 'user', userRoot, newText)
  assert.equal(r.name, 'alpha')
  assert.equal(readFileSync(join(userRoot, 'alpha', 'SKILL.md'), 'utf8'), newText)
  await assert.rejects(() => gw.update('alpha', 'user', userRoot, '---\nname: other\ndescription: x\n---\n'), /不能修改技能名/)
  assert.equal(readFileSync(join(userRoot, 'alpha', 'SKILL.md'), 'utf8'), newText)
  await assert.rejects(() => gw.update('alpha', 'user', userRoot, 'no frontmatter'), /frontmatter/)
  await assert.rejects(() => gw.update('alpha', 'user', userRoot, '---\nname: alpha\ndescription: x\nuser-invocable: maybe\n---\n'), /user-invocable 必须是布尔值/)

  // 删除：目录束连同目录内容、单文件、项目级
  writeFileSync(join(userRoot, 'alpha', 'extra.txt'), 'bundle asset')
  await gw.delete('alpha', 'user', userRoot)
  assert.equal(existsSync(join(userRoot, 'alpha')), false)
  await gw.delete('off-one', 'user', userRoot)
  assert.equal(existsSync(join(userRoot, 'off-one.md')), false)
  await gw.delete('proj-one', 'project', projRoot)
  assert.equal(existsSync(join(projRoot, 'proj-one')), false)

  // 兼容旧 DSH（0.3.x）：Workspace 持有 path 与 status()
  const legacyCtx = {
    skills: ctx.skills,
    get: (k) => (k === 'workspaceRegistry' ? { list: () => [{ path: ws, title: 'Legacy WS', sessionIds: ['s1'], status: async () => 'ok' }] } : undefined),
  }
  const legacyGw = Object.create(SkillManagerGateway.prototype)
  legacyGw.ctx = legacyCtx
  const legacyWs = await legacyGw.workspaces()
  assert.deepEqual(legacyWs.workspaces.map((w) => [w.path, w.label]), [[ws, 'Legacy WS']])
  // 非 ok 状态与无法解析的环境应被跳过
  const brokenCtx = {
    skills: ctx.skills,
    get: (k) => (k === 'workspaceRegistry' ? {
      environments: { mainDirectory: () => { throw new Error('gone') } },
      list: () => [{ defaultEnvironmentId: 'env-x', title: 'Broken', sessionIds: [] }, { defaultEnvironmentId: 'env-y', title: 'Bad', sessionIds: [] }],
    } : undefined),
  }
  const brokenGw = Object.create(SkillManagerGateway.prototype)
  brokenGw.ctx = brokenCtx
  assert.equal((await brokenGw.workspaces()).workspaces.length, 0)

  console.log('HOST UNIT TESTS OK')
} finally {
  rmSync(base, { recursive: true, force: true })
}
