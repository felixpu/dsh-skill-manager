/**
 * dsh-skill-manager 宿主半身。
 *
 * Typert 远程服务 `dshSkillManager`：按系统 / 用户 / 项目三级扫描技能，
 * 支持查看全文、启停、编辑与删除（系统级只读）。
 */
import { z } from 'zod'
import { parse as parseYaml } from 'yaml'
import { readdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve as resolvePath, sep } from 'node:path'
import { homedir } from 'node:os'

export const name = '@sometin/dsh-skill-manager'
export const inject = ['typert', 'skills']

const DISABLED_SUFFIX = '.disabled'
const SKIP_DIRS = new Set(['node_modules', '.git', '.hg', '.svn'])
const MAX_DEPTH = 8
const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

function strictCodec(symbol, schema) {
  return { mode: 'strict', typeSymbol: symbol, create: () => schema }
}

function homes() {
  const dshHome = resolvePath(process.env.DSH_HOME?.trim() ? process.env.DSH_HOME : join(homedir(), '.dsh'))
  const agentsHome = resolvePath(process.env.DSH_AGENTS_HOME?.trim() ? process.env.DSH_AGENTS_HOME : join(homedir(), '.agents'))
  return { dshHome, agentsHome }
}

async function exists(path) {
  try {
    await stat(path)
    return true
  } catch {
    return false
  }
}

async function isDir(path) {
  try {
    return (await stat(path)).isDirectory()
  } catch {
    return false
  }
}

/** 向上找最近的 .git 祖先作为项目根；找不到回退到 cwd 本身。 */
async function findProjectRoot(cwd) {
  let current = resolvePath(cwd)
  while (true) {
    if (await exists(join(current, '.git'))) return current
    const parent = dirname(current)
    if (parent === current) return resolvePath(cwd)
    current = parent
  }
}

function pathKey(p) {
  const norm = resolvePath(p)
  return process.platform === 'win32' ? norm.toLowerCase() : norm
}

function normalizeText(raw) {
  return String(raw).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
}

/** 宽松解析：仅用于展示（名称、描述、调用开关）。 */
function parseFrontmatter(raw) {
  const text = normalizeText(raw).trimStart()
  if (!text.startsWith('---')) return undefined
  const firstEnd = text.indexOf('\n')
  if (firstEnd === -1) return undefined
  const closing = text.indexOf('\n---', firstEnd + 1)
  const fmEnd = closing === -1 ? text.length : closing
  const fm = text.slice(3, fmEnd)
  let data
  try {
    data = parseYaml(fm)
  } catch {
    return undefined
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) return undefined
  const str = (v) => (typeof v === 'string' ? v : undefined)
  const bool = (v) => {
    if (v === undefined) return undefined
    const lower = String(v).toLowerCase()
    if (['true', 'yes', 'on', '1'].includes(lower)) return true
    if (['false', 'no', 'off', '0'].includes(lower)) return false
    return undefined
  }
  const name = str(data.name)
  return {
    name: name !== undefined && NAME_RE.test(name) ? name : undefined,
    description: str(data.description) ?? '',
    whenToUse: str(data.whenToUse),
    modelInvocable: bool(data['disable-model-invocation']) !== true,
    userInvocable: bool(data['user-invocable']) !== false,
  }
}

/** 严格校验：与 dsh-skill-filesystem 的接收规则对齐。 */
function validateSkillText(raw) {
  const text = normalizeText(raw).trimStart()
  if (!text.startsWith('---')) return { ok: false, error: '缺少 YAML frontmatter（文件必须以 --- 开头）' }
  const firstEnd = text.indexOf('\n')
  if (firstEnd === -1) return { ok: false, error: 'frontmatter 未闭合' }
  const closing = text.indexOf('\n---', firstEnd + 1)
  if (closing === -1) return { ok: false, error: 'frontmatter 未闭合（缺少结尾的 ---）' }
  const fm = text.slice(firstEnd + 1, closing)
  let data
  try {
    data = parseYaml(fm)
  } catch (error) {
    return { ok: false, error: 'frontmatter 不是合法的 YAML：' + (error instanceof Error ? error.message : String(error)) }
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    return { ok: false, error: 'frontmatter 必须是键值对（YAML 映射）' }
  }
  for (const key of ['disableModelInvocation', 'modelInvocable', 'userInvocable']) {
    if (key in data) return { ok: false, error: '不支持旧字段 "' + key + '"，请改用 disable-model-invocation / user-invocable' }
  }
  const name = data.name
  if (typeof name !== 'string' || name.length === 0) return { ok: false, error: 'frontmatter 缺少 name（必须是非空字符串）' }
  if (!NAME_RE.test(name)) return { ok: false, error: '技能名 "' + name + '" 不符合命名规则（仅小写字母、数字与连字符）' }
  if (typeof data.description !== 'string' || data.description.trim().length === 0) {
    return { ok: false, error: 'frontmatter 缺少 description（必须是非空字符串）' }
  }
  if (data.whenToUse !== undefined && typeof data.whenToUse !== 'string') return { ok: false, error: 'whenToUse 必须是字符串' }
  for (const key of ['disable-model-invocation', 'user-invocable']) {
    const value = data[key]
    if (value !== undefined && typeof value !== 'boolean') {
      return { ok: false, error: key + ' 必须是布尔值' }
    }
  }
  if (data.metadata !== undefined && (typeof data.metadata !== 'object' || data.metadata === null || Array.isArray(data.metadata))) {
    return { ok: false, error: 'metadata 必须是对象' }
  }
  return { ok: true, name }
}

// ── 传输 schema ─────────────────────────────────────────────────────────────
const levelSchema = z.enum(['system', 'user', 'project'])
const writableScopeSchema = z.enum(['user', 'project'])
const workspaceRowSchema = z.object({ path: z.string(), label: z.string(), sessions: z.number().int().nonnegative() })
const skillRowSchema = z.object({
  name: z.string(),
  description: z.string(),
  level: levelSchema,
  source: z.string(),
  provider: z.string(),
  workspace: z.string().optional(),
  root: z.string(),
  path: z.string(),
  enabled: z.boolean(),
  readOnly: z.boolean(),
  modelInvocable: z.boolean(),
  userInvocable: z.boolean(),
  whenToUse: z.string().optional(),
})
const workspacesResultSchema = z.object({ workspaces: z.array(workspaceRowSchema) })
const listResultSchema = z.object({ skills: z.array(skillRowSchema), workspaces: z.array(workspaceRowSchema), registryComplete: z.boolean() })
const detailSkillSchema = z.object({
  name: z.string(),
  description: z.string(),
  content: z.string(),
  path: z.string(),
  enabled: z.boolean(),
  source: z.string(),
  level: levelSchema,
  readOnly: z.boolean(),
  modelInvocable: z.boolean(),
  userInvocable: z.boolean(),
  whenToUse: z.string().optional(),
})
const detailResultSchema = z.object({ skill: detailSkillSchema.nullable() })
const setEnabledResultSchema = z.object({ name: z.string(), enabled: z.boolean() })
const updateResultSchema = z.object({ name: z.string(), bytes: z.number().int().nonnegative() })
const deleteResultSchema = z.object({ name: z.string() })

function codec(symbol, schema) {
  return strictCodec('dsh-skill-manager#' + symbol, schema)
}

const MANIFEST = {
  package: '@sometin/dsh-skill-manager',
  face: 'host',
  schemas: [],
  invocations: [
    {
      id: 'dsh-skill-manager#dshSkillManager/list',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'list',
      invocation: { kind: 'direct' },
      parameters: [],
      result: codec('ListResult', listResultSchema),
    },
    {
      id: 'dsh-skill-manager#dshSkillManager/workspaces',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'workspaces',
      invocation: { kind: 'direct' },
      parameters: [],
      result: codec('WorkspacesResult', workspacesResultSchema),
    },
    {
      id: 'dsh-skill-manager#dshSkillManager/detail',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'detail',
      invocation: { kind: 'direct' },
      parameters: [
        { name: 'name', wire: 'name', source: 'json', codec: codec('Name', z.string()) },
        { name: 'level', wire: 'level', source: 'json', codec: codec('Level', levelSchema) },
        { name: 'root', wire: 'root', source: 'json', acceptsUndefined: true, codec: codec('Root', z.string().optional()) },
      ],
      result: codec('DetailResult', detailResultSchema),
    },
    {
      id: 'dsh-skill-manager#dshSkillManager/setEnabled',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'setEnabled',
      invocation: { kind: 'direct' },
      parameters: [
        { name: 'name', wire: 'name', source: 'json', codec: codec('Name', z.string()) },
        { name: 'level', wire: 'level', source: 'json', codec: codec('WritableScope', writableScopeSchema) },
        { name: 'root', wire: 'root', source: 'json', acceptsUndefined: true, codec: codec('Root', z.string().optional()) },
        { name: 'enabled', wire: 'enabled', source: 'json', codec: codec('Enabled', z.boolean()) },
      ],
      result: codec('SetEnabledResult', setEnabledResultSchema),
    },
    {
      id: 'dsh-skill-manager#dshSkillManager/update',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'update',
      invocation: { kind: 'direct' },
      parameters: [
        { name: 'name', wire: 'name', source: 'json', codec: codec('Name', z.string()) },
        { name: 'level', wire: 'level', source: 'json', codec: codec('WritableScope', writableScopeSchema) },
        { name: 'root', wire: 'root', source: 'json', acceptsUndefined: true, codec: codec('Root', z.string().optional()) },
        { name: 'content', wire: 'content', source: 'json', codec: codec('Content', z.string()) },
      ],
      result: codec('UpdateResult', updateResultSchema),
    },
    {
      id: 'dsh-skill-manager#dshSkillManager/delete',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'delete',
      invocation: { kind: 'direct' },
      parameters: [
        { name: 'name', wire: 'name', source: 'json', codec: codec('Name', z.string()) },
        { name: 'level', wire: 'level', source: 'json', codec: codec('WritableScope', writableScopeSchema) },
        { name: 'root', wire: 'root', source: 'json', acceptsUndefined: true, codec: codec('Root', z.string().optional()) },
      ],
      result: codec('DeleteResult', deleteResultSchema),
    },
  ],
  model: { services: [], events: [], objects: [] },
}

/** 扫描单个技能根目录，返回原始条目（含停用条目）。 */
async function scanRoot(root, level, workspace) {
  const out = []
  const visit = async (dir, rel, depth) => {
    if (depth >= MAX_DEPTH) return
    let items
    try {
      items = await readdir(dir, { withFileTypes: true })
    } catch {
      return
    }
    for (const item of items) {
      if (item.name.startsWith('.') || SKIP_DIRS.has(item.name)) continue
      const full = join(dir, item.name)
      const dirFlag = item.isDirectory() || (item.isSymbolicLink() && (await isDir(full)))
      if (dirFlag) {
        const md = join(full, 'SKILL.md')
        const disabled = md + DISABLED_SUFFIX
        const mdExists = await exists(md)
        const disabledExists = await exists(disabled)
        if (mdExists || disabledExists) {
          const file = mdExists ? md : disabled
          const raw = await readFile(file, 'utf8').catch(() => '')
          const parsed = parseFrontmatter(raw)
          out.push({
            name: parsed?.name ?? item.name,
            description: parsed?.description ?? '',
            whenToUse: parsed?.whenToUse,
            modelInvocable: parsed?.modelInvocable ?? true,
            userInvocable: parsed?.userInvocable ?? true,
            enabled: mdExists,
            kind: 'bundle',
            file,
            dirBundle: true,
            root,
            level,
            workspace,
          })
        } else {
          await visit(full, rel ? rel + '/' + item.name : item.name, depth + 1)
        }
      } else if (item.isFile() && rel === '') {
        if (item.name.endsWith('.md' + DISABLED_SUFFIX)) {
          const raw = await readFile(full, 'utf8').catch(() => '')
          const parsed = parseFrontmatter(raw)
          out.push({
            name: parsed?.name ?? item.name.slice(0, -('.md' + DISABLED_SUFFIX).length),
            description: parsed?.description ?? '',
            whenToUse: parsed?.whenToUse,
            modelInvocable: parsed?.modelInvocable ?? true,
            userInvocable: parsed?.userInvocable ?? true,
            enabled: false,
            kind: 'flat',
            file: full,
            dirBundle: false,
            root,
            level,
            workspace,
          })
        } else if (item.name.endsWith('.md')) {
          const raw = await readFile(full, 'utf8').catch(() => '')
          const parsed = parseFrontmatter(raw)
          out.push({
            name: parsed?.name ?? item.name.slice(0, -3),
            description: parsed?.description ?? '',
            whenToUse: parsed?.whenToUse,
            modelInvocable: parsed?.modelInvocable ?? true,
            userInvocable: parsed?.userInvocable ?? true,
            enabled: true,
            kind: 'flat',
            file: full,
            dirBundle: false,
            root,
            level,
            workspace,
          })
        }
      }
    }
  }
  await visit(root, '', 0)
  return out
}

/**
 * 枚举已知工作区并解析项目根：依次回退 workspaceRegistry / workspaces / sessions 三个来源，
 * 按项目根去重，按名称与路径排序。
 * @param {object} ctx 插件上下文
 * @returns {Promise<Array<{path: string, label: string, sessions: number}>>}
 */
async function enumerateWorkspaces(ctx) {
  const map = new Map()
  const add = async (path, label, sessions) => {
    if (typeof path !== 'string' || path === '') return
    if (!(await isDir(resolvePath(path)))) return
    let project
    try {
      project = await findProjectRoot(resolvePath(path))
    } catch {
      return
    }
    const key = pathKey(project)
    if (map.has(key)) return
    map.set(key, { path: project, label: label || basename(project) || project, sessions: sessions ?? 0 })
  }
  try {
    const registry = ctx.get('workspaceRegistry')
    if (registry !== undefined && typeof registry.list === 'function') {
      let environments
      try {
        environments = registry.environments
      } catch {
        environments = undefined
      }
      for (const workspace of registry.list()) {
        // Workspace 主目录：优先取 path，缺失时从默认环境 environments.mainDirectory 解析。
        let path = typeof workspace.path === 'string' ? workspace.path : undefined
        if (path === undefined && typeof workspace.defaultEnvironmentId === 'string' && environments !== undefined && typeof environments.mainDirectory === 'function') {
          try {
            path = environments.mainDirectory(workspace.defaultEnvironmentId)
          } catch {
            path = undefined
          }
        }
        if (typeof path !== 'string' || path === '') continue
        try {
          if (typeof workspace.status === 'function' && (await workspace.status()) !== 'ok') continue
        } catch {
          // 状态探测不可用：保留记录
        }
        await add(path, workspace.title, Array.isArray(workspace.sessionIds) ? workspace.sessionIds.length : 0)
      }
    }
  } catch {
    // 注册表不可用：继续回退
  }
  try {
    const workspaces = ctx.get('workspaces')
    if (workspaces !== undefined && typeof workspaces.list === 'function') {
      const listed = await workspaces.list()
      for (const ws of Array.isArray(listed) ? listed : []) {
        const path = ws.path ?? ws.root
        if (typeof path === 'string') await add(path, ws.title ?? ws.name, 0)
      }
    }
  } catch {
    // 在线工作区服务不可用：继续回退
  }
  try {
    const sessions = ctx.get('sessions')
    if (sessions !== undefined && typeof sessions.list === 'function') {
      for (const session of sessions.list()) {
        if (session?.header?.cwd) await add(session.header.cwd, undefined, 1)
      }
    }
  } catch {
    // 会话列表不可用
  }
  return [...map.values()].sort((a, b) => a.label.localeCompare(b.label) || a.path.localeCompare(b.path))
}

/** 受管根目录：用户根 + 每个已知工作区的一对项目根。 */
async function managedRoots(ctx) {
  const { dshHome, agentsHome } = homes()
  const roots = []
  const seen = new Set()
  const push = (path, level, workspace) => {
    const key = pathKey(path)
    if (seen.has(key)) return
    seen.add(key)
    roots.push({ path: resolvePath(path), level, workspace })
  }
  push(join(dshHome, 'skills'), 'user', undefined)
  push(join(agentsHome, 'skills'), 'user', undefined)
  for (const ws of await enumerateWorkspaces(ctx)) {
    push(join(ws.path, '.dsh', 'skills'), 'project', ws.path)
    push(join(ws.path, '.agents', 'skills'), 'project', ws.path)
  }
  return roots
}

export class SkillManagerGateway {
  constructor(ctx) {
    this.ctx = ctx
    this.typertRemote = Object.freeze({ service: this, serviceKey: 'dshSkillManager', namespace: 'dshSkillManager' })
  }

  /** 扫描所有受管根目录，合并原始技能条目。 */
  async allEntries() {
    const roots = await managedRoots(this.ctx)
    const perRoot = await Promise.all(roots.map((root) => scanRoot(root.path, root.level, root.workspace)))
    return perRoot.flat()
  }

  /** 返回已知工作区列表 { workspaces }。 */
  async workspaces() {
    return { workspaces: await enumerateWorkspaces(this.ctx) }
  }

  /**
   * 列出全部技能：受管根目录扫描结果 + 宿主注册表技能，按系统 / 用户 / 项目排序。
   * @returns {Promise<{skills: object[], workspaces: object[], registryComplete: boolean}>}
   */
  async list() {
    const [entries, registry, workspaces] = await Promise.all([
      this.allEntries(),
      this.ctx.skills.list().catch(() => []),
      enumerateWorkspaces(this.ctx),
    ])
    const managedPaths = new Set(entries.map((e) => pathKey(e.file)))
    const rows = []
    const seen = new Set()
    const push = (row) => {
      const key = row.level + '\u0000' + row.root + '\u0000' + row.name
      if (seen.has(key)) return
      seen.add(key)
      rows.push(row)
    }
    for (const e of entries) {
      push({
        name: e.name,
        description: e.description,
        ...(e.whenToUse !== undefined ? { whenToUse: e.whenToUse } : {}),
        level: e.level,
        source: e.level === 'project' ? 'workspace' : 'user',
        provider: 'filesystem',
        ...(e.workspace !== undefined ? { workspace: e.workspace } : {}),
        root: e.root,
        path: e.file,
        enabled: e.enabled,
        readOnly: false,
        modelInvocable: e.modelInvocable,
        userInvocable: e.userInvocable,
      })
    }
    for (const skill of registry) {
      if (typeof skill.path === 'string' && managedPaths.has(pathKey(skill.path))) continue
      const source = skill.source ?? (skill.provider === 'runtime' ? 'runtime' : '')
      push({
        name: skill.name,
        description: skill.description,
        ...(skill.whenToUse !== undefined ? { whenToUse: skill.whenToUse } : {}),
        level: 'system',
        source,
        provider: skill.provider,
        root: '',
        path: typeof skill.path === 'string' ? skill.path : '',
        enabled: true,
        readOnly: true,
        modelInvocable: skill.invocation?.modelInvocable ?? true,
        userInvocable: skill.invocation?.userInvocable ?? true,
      })
    }
    const levelRank = { system: 0, user: 1, project: 2 }
    rows.sort((a, b) => levelRank[a.level] - levelRank[b.level] || a.name.localeCompare(b.name))
    return { skills: rows, workspaces, registryComplete: true }
  }

  /** 定位一个可管理的条目（只限受管根目录内的用户级/项目级）。 */
  async locate(name, scope, root) {
    if (scope === 'system') throw new Error('系统级技能只读，不能修改')
    if (scope !== 'user' && scope !== 'project') throw new Error('未知级别：' + scope)
    const entries = await this.allEntries()
    const matches = entries.filter((e) => e.name === name && e.level === scope)
    if (matches.length === 0) throw new Error('找不到技能：' + name)
    if (root !== undefined && root !== '') {
      const target = pathKey(root)
      const hit = matches.find((e) => pathKey(e.root) === target)
      if (hit === undefined) throw new Error('技能不在指定根目录内：' + root)
      return hit
    }
    return matches[0]
  }

  /**
   * 读取技能详情与正文；系统级从宿主注册表读取，其余从受管文件读取。
   * @param {string} name 技能名
   * @param {'system'|'user'|'project'} level 级别
   * @param {string} [root] 指定根目录；缺省匹配任一受管根
   * @returns {Promise<{skill: object|null}>}
   */
  async detail(name, level, root) {
    if (level === 'system') {
      const skills = await this.ctx.skills.list().catch(() => [])
      const found = skills.find((s) => s.name === name)
      if (found === undefined) return { skill: null }
      let content = ''
      let path = typeof found.path === 'string' ? found.path : ''
      if (path !== '') {
        content = await readFile(path, 'utf8').catch(() => '')
      } else {
        const def = await this.ctx.skills.get(name).catch(() => undefined)
        content = def?.content ?? ''
        path = typeof def?.path === 'string' ? def.path : ''
      }
      return {
        skill: {
          name: found.name,
          description: found.description,
          ...(found.whenToUse !== undefined ? { whenToUse: found.whenToUse } : {}),
          content,
          path,
          enabled: true,
          source: found.source ?? (found.provider === 'runtime' ? 'runtime' : ''),
          level: 'system',
          readOnly: true,
          modelInvocable: found.invocation?.modelInvocable ?? true,
          userInvocable: found.invocation?.userInvocable ?? true,
        },
      }
    }
    const entry = await this.locate(name, level, root)
    const content = await readFile(entry.file, 'utf8').catch(() => '')
    return {
      skill: {
        name: entry.name,
        description: entry.description,
        ...(entry.whenToUse !== undefined ? { whenToUse: entry.whenToUse } : {}),
        content,
        path: entry.file,
        enabled: entry.enabled,
        source: entry.level === 'project' ? 'workspace' : 'user',
        level: entry.level,
        readOnly: false,
        modelInvocable: entry.modelInvocable,
        userInvocable: entry.userInvocable,
      },
    }
  }

  /**
   * 启停技能：给技能文件改名以添加或移除 `.disabled` 后缀。
   * @param {string} name 技能名
   * @param {'user'|'project'} level 级别
   * @param {string} [root] 指定根目录
   * @param {boolean} enabled 目标启用状态
   * @returns {Promise<{name: string, enabled: boolean}>}
   */
  async setEnabled(name, level, root, enabled) {
    const entry = await this.locate(name, level, root)
    if (entry.enabled === enabled) return { name, enabled }
    const target = enabled ? entry.file.slice(0, -DISABLED_SUFFIX.length) : entry.file + DISABLED_SUFFIX
    if (await exists(target)) throw new Error('目标文件已存在：' + target)
    await rename(entry.file, target)
    return { name, enabled }
  }

  /**
   * 校验并原子写回技能正文：先写临时文件再 rename。
   * 校验失败、修改技能名或文件类型不受支持时抛出错误。
   * @param {string} name 技能名
   * @param {'user'|'project'} level 级别
   * @param {string} [root] 指定根目录
   * @param {string} content 新的技能全文
   * @returns {Promise<{name: string, bytes: number}>}
   */
  async update(name, level, root, content) {
    const entry = await this.locate(name, level, root)
    const checked = validateSkillText(content)
    if (!checked.ok) throw new Error(checked.error)
    if (checked.name !== name) throw new Error('不能修改技能名：原为 "' + name + '"，新为 "' + checked.name + '"')
    if (entry.dirBundle && basename(entry.file) !== 'SKILL.md' && basename(entry.file) !== 'SKILL.md' + DISABLED_SUFFIX) {
      throw new Error('无法识别的技能文件名：' + entry.file)
    }
    if (!entry.dirBundle && !(entry.file.endsWith('.md') || entry.file.endsWith('.md' + DISABLED_SUFFIX))) {
      throw new Error('无法识别的技能文件名：' + entry.file)
    }
    const tmp = entry.file + '.tmp-' + process.pid + '-' + Date.now()
    const normalized = normalizeText(content)
    await writeFile(tmp, normalized, 'utf8')
    try {
      await rename(tmp, entry.file)
    } catch (error) {
      await rm(tmp, { force: true }).catch(() => {})
      throw error
    }
    return { name, bytes: Buffer.byteLength(normalized, 'utf8') }
  }

  /**
   * 删除技能：目录束删除整个目录，单文件删除该文件；目标必须位于受管根目录内。
   * @param {string} name 技能名
   * @param {'user'|'project'} level 级别
   * @param {string} [root] 指定根目录
   * @returns {Promise<{name: string}>}
   */
  async delete(name, level, root) {
    const entry = await this.locate(name, level, root)
    if (entry.dirBundle) {
      const dir = dirname(entry.file)
      if (pathKey(dir) === pathKey(entry.root) || !pathKey(dir).startsWith(pathKey(entry.root) + sep)) {
        throw new Error('拒绝删除：目标不在受管根目录内')
      }
      await rm(dir, { recursive: true, force: true })
    } else {
      if (pathKey(dirname(entry.file)) !== pathKey(entry.root)) throw new Error('拒绝删除：目标不在受管根目录内')
      await rm(entry.file, { force: true })
    }
    return { name }
  }
}

/** 注册 Typert 远程服务 `dshSkillManager` 及其调用清单。 */
export function apply(ctx) {
  const gateway = new SkillManagerGateway(ctx)
  ctx.provide('dshSkillManager', gateway)
  ctx.effect(() => ctx.typert.register(MANIFEST), 'dsh-skill-manager: typert manifest')
}

export { MANIFEST }
