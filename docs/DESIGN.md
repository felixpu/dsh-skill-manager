# 设计：dsh-skill-manager —— DSH 插件页「技能」管理标签

> 日期：2026-12-16 · 状态：已确认范围（查看 + 启停 + 编辑 + 删除；项目级扫描全部已知工作区）

## 1. 意图

用户已有数十个技能，分散在系统内置（bundled / 插件随包）、用户目录、各工作区项目目录。当前只能在「技能与 MCP」类侧栏里看扁平列表，无法按「系统 / 用户 / 项目」分级浏览，也不能在自带的**插件页**统一管理。

本插件在插件页顶部与「已安装 / 连接器 / 发现」并列处增加一个 **「技能」** 标签，提供分级查看与热管理。

## 2. 目标与非目标

**目标**
- 插件页新增「技能」标签：按 **全部 / 系统 / 用户 / 项目** 四级筛选，带计数。
- 列表展示技能名、描述、来源（内置 / 插件随包 / 用户目录 / 工作区目录）、状态（启用 / 停用）。
- 详情面板展示完整 `SKILL.md` 原文、路径、调用策略（模型可调用 / 用户可调用）。
- 用户级、项目级技能：**启用 / 停用**（改名 `*.disabled`）、**编辑**（写回原文，校验 frontmatter）、**删除**（需二次确认；目录束连同目录一并删除）。
- 系统级（bundled、插件随包、运行时注册）：**只读**，不提供启停/编辑/删除。
- 变更即时生效：操作后重新拉取列表；`ctx.skills` 注册表的 `skills/change` 事件触发页面刷新。

**非目标（第一版不做）**
- 新增 / 导入技能（拖拽 zip、目录束）。
- 作用域迁移（把技能从用户级搬到项目级）。
- 分组、排序自定义、依赖体检。
- 修改 `~/.claude/skills` 等非 DSH 目录。

## 3. 入口与界面

复用宿主已开放的 `plugins.tab` 槽位（`@deepseek-ai/dsh-client-ui-plugin-manager/src/client/slot-contract.ts`）：

```ts
ctx.slots.inject('plugins.tab', () => ctx.slots.register({
  name: 'plugins.tab',
  id: 'skills',
  label: () => t('tab'),      // 「技能」
  order: 0,                    // 等官方「连接器」登记后立即登记（见第 8 节），排在连接器之后、发现之前
  locale: 'skillManager',
}, SkillManagerTab))
```

`plugins.tab` 是 `list`、`scope: 'root'` 槽位，宿主渲染选中的标签内容。标签文案走 `ctx.locale`，主题颜色一律用 `--dsw-alias-*` token，不写死颜色。

界面（与插件页「连接器」统一视觉语言）：

```
插件
安装、启用和配置插件 ⓘ

[ 已安装 | 连接器 | 发现 | 技能 ]         ← 技能标签
 [ 全部 80 | 系统 19 | 用户 49 | 项目 12 ]      [搜索技能]  [刷新]
 系统级 19 个
  ┌────┐ brainstorming
  │文档│ You MUST use this before any creative work…                  ›
  └────┘
 用户级 49 个
  …
 项目级 12 个 · 2 个工作区
  社区活动  3            /Users/felix/社区活动
   ┌────┐ alltuu-platform   [已停用]
   │文档│ 图片直播平台操作 skill…                                   ›
   └────┘
```

选中技能后右侧滑出详情面板（列表收窄为 360px）：

```
┌──────────────────────────────────────────────┐
│ brainstorming  [系统] [已启用] [只读]      × │
│ 描述…                                        │
│ 来源  插件提供                               │
│ 路径  ~/.dsh/.../brainstorming/SKILL.md      │
│ 调用  模型可调用 · 用户可调用                 │
│ [停用] [编辑] [删除]            [阅读|Markdown]│
│ ── 阅读模式渲染后的 Markdown 正文 ─────────── │
└──────────────────────────────────────────────┘
```

- 顶部不再重复页面标题；左侧分段筛选、右侧搜索与刷新，与官方连接器 / 发现工具栏对齐。
- 列表行复用连接器的「图标磁贴 + 标题 + 单行描述 + 右侧动作」结构；分组标题复用连接器分区标题样式（14px 中等字重 + 计数）。
- 未选中技能时不显示空详情面板，列表通栏。
- 详情区提供「阅读 / Markdown」切换：阅读模式渲染正文（去掉 frontmatter，marked 词法分析后转 React 元素，不经 innerHTML，原始 HTML 按文本显示）；Markdown 模式显示完整原文。
- 编辑时自动进入 Markdown 模式；切回阅读模式可预览未保存草稿，保存成功后回到阅读模式。
- **项目级按工作区分组**：全部视图按系统级 / 用户级 / 项目级分段，项目级内部按工作区分组；项目筛选视图只列工作区分组，每组标题显示工作区名称、绝对路径与技能数，并提供工作区下拉框按单个工作区过滤。
- **列表易用性**：启用态技能排在前面，停用态沉到每个分组 / 工作区的底部（同状态按名称排序），分组与工作区标题显示停用数量；切换级别 / 工作区 / 搜索词使当前选中项不再可见时自动关闭详情；再次点击已选中的技能行也可收起详情。
- **草稿保护与焦点顺序**：编辑中有未保存修改时，会丢弃草稿的导航（切换级别 / 工作区 / 搜索、关闭详情、切换技能）先显示内联确认条「放弃修改并继续 / 继续编辑」，取消不改变筛选与草稿；编辑态只保留「保存 / 取消」（DOM 焦点顺序一致）并自动聚焦编辑器，`beforeunload` 拦截误关闭。
- **自动刷新与空态**：窗口 focus / visibilitychange 以及 20 秒兜底轮询做静默刷新；编辑、操作中或待确认草稿时暂停刷新。筛选 / 搜索无结果时显示「清除筛选」按钮。
- 删除使用内联确认（不依赖宿主 Modal），防止误删。
- 系统级详情只显示原文与路径，不显示启停/保存/删除按钮，并标注「只读」。

## 4. 数据来源与分级

宿主侧通过 `ctx.skills`（`@deepseek-ai/dsh-skill`）读取当前生效目录，同时扫描磁盘以区分三级别与停用项：

| 级别 | 来源 | 可管理 |
|---|---|---|
| 系统 `system` | `source === 'bundled'`、`source === 'runtime'`、`provider !== 'filesystem'`（插件注册的 provider），或路径不在任何受管根目录内 | 只读 |
| 用户 `user` | `<dshHome>/skills`、`<agentsHome>/skills` 下的 `*.md` 或 `<dir>/SKILL.md` | 启停 / 编辑 / 删除 |
| 项目 `project` | 每个已知工作区的 `<workspace>/.dsh/skills`、`<workspace>/.agents/skills`（与 `skill-filesystem` 的 `scanSkillRoots` 规则一致：以 `.git` 根为项目锚点） | 启停 / 编辑 / 删除 |

已知工作区来源（按顺序去重合并）：
1. `ctx.get('workspaceRegistry')?.list()` 中 `status() === 'ok'` 的工作区；
2. 活跃会话 / 代理的 `header.cwd`（`ctx.get('sessions')?.list()`）；
3. `ctx.get('workspaces')?.list()`（若存在）。

工作区路径统一向上找最近的 `.git` 祖先作为项目根，并对不存在的目录做 `stat` 过滤。无已知工作区时项目级为空，不报错。

停用项：磁盘上名为 `*.md.disabled` 或目录束改名后的 `<name>.disabled`，在列表中标记 `enabled: false`，不参与注册表，但仍归入对应级别；停用路径为「原路径 + `.disabled`」，启用时改名回去。

**优先级与遮蔽**：同一级别内同名只保留最先发现的一项（`skill-filesystem` 的 rank 顺序）；跨级别同名各自独立展示（项目级可遮蔽用户级，同名时列表标「与用户级同名」提示）。

**调用策略**：`invocation.modelInvocable` / `invocation.userInvocable` 展示为两个小徽标。

## 5. 前后端通信

宿主导出 `dshSkillManager` 服务（继承 `TypertRemoteService`，来自 `@deepseek-ai/dsh-typert-protocol`），通过 `ctx.typert.register(MANIFEST)` 注册远程描述符；浏览器侧 `ctx.remote.$mount(CONTRIBUTION)` 后用 `ctx.get('remote.dshSkillManager')` 调用。与 `dsh-skill-mcp-panel` 已验证的 0.3.0-rc.2 用法一致。

### 5.1 RPC 契约

命名空间 `dshSkillManager`，全部方法返回 `{ ok: true, value } | { ok: false, error: { code, message } }`（Typert 远程结果包装）。

| 方法 | 参数 | 返回 |
|---|---|---|
| `list` | `{ workspace?: string; sessionId?: string }` 可省 | `{ skills: SkillRow[], workspaces: WorkspaceRow[], registryComplete: boolean }` |
| `detail` | `name: string`, `scope: 'user' \| 'project' \| 'system'`, `root?: string` | `{ name, description, content, path, directory?, enabled, source, level, readOnly, modelInvocable, userInvocable }` |
| `setEnabled` | `name`, `scope: 'user' \| 'project'`, `root?`, `enabled: boolean` | `{ name, enabled }` |
| `update` | `name`, `scope: 'user' \| 'project'`, `root?`, `content: string` | `{ name, bytes }` |
| `delete` | `name`, `scope: 'user' \| 'project'`, `root?` | `{ name }` |

`SkillRow`: `{ name, description, level, source, provider, workspace?, root, path, enabled, readOnly, modelInvocable, userInvocable, shadowed? }`。

`root` 为技能根目录（如 `~/.dsh/skills` 或 `<workspace>/.dsh/skills` 的展开绝对路径），用于在同一工作区/来源中精确锁定目标，避免只按名字误伤其他作用域。

### 5.2 安全与校验

- `scope` 只接受 `'user' | 'project'` 用于写操作；`system` 一律拒绝（`SKILL_READONLY`）。
- `root` 必须是扫描得到的受管根目录之一（字符串完全匹配规范化后的根），防止路径穿越。`detail` 允许 `system` 只读。
- `update`：内容先按与 `dsh-skill-filesystem` 相同的规则校验（YAML frontmatter 可解析、`name` 符合 kebab-case、属性全为字符串、至少含 `name`），且树内 `name` 不得改变（避免破坏路径映射）；原文以原子写（先写临时文件再 rename）。
- `delete`：先确认文件仍在受管根目录内且是文件/目录束（`SKILL.md` 或 `*.md`），删除目录束时仅删其所在目录（不得删根目录本身）。
- `setEnabled` 停用时在原路径后加 `.disabled`，启用时去掉；目标已存在则报错不覆盖。

## 6. 技术方案选择

- **A. 单独 Typert 远程服务 + `plugins.tab` 客户端 bundle**（选用）。与现有插件生态一致；不需要后端 HTTP 路由；客户端 bundle 通过 `window.__ModuleLoader__.load` 注册，`require` 仅用 `react`、`react/jsx-runtime`。
- B. 复用 `dsh-skill-mcp-panel` 的 `skillsViewer` 服务：耦合他人包、同为 root 注入会冲突，不选。
- C. 纯客户端读文件 API：Web 浏览器无法访问磁盘，不选。

## 7. 仓库与构建

独立仓库 `/Users/felix/git/dsh-skill-manager`（本索引仓库只留 README 条目与设计文档）。源码在 `src/`（宿主 `src/index.js` 与可选的源码映射），构建产物 `lib/`、`client/` 入库；`build.mjs` 用 esbuild 产出 `lib/index.js` 与 `client/client.js`（IIFE 包装为 `__ModuleLoader__.load({ id, factory })`）。本地 `@deepseek-ai/dsh-typert-protocol` 与 `zod` 作为 peer/外部依赖由宿主解析，不打包。

**实现落地修订（实测 0.3.0-rc.2）**：本地 `link:` 安装时宿主从插件真实路径导入，无法解析 profile 的 `node_modules`，因此宿主代码不 import 任何 DSH 协议包——用 `ctx.provide('dshSkillManager', gateway)` 注册服务，并手工挂 `typertRemote` 绑定（`{ service, serviceKey: 'dshSkillManager', namespace: 'dshSkillManager' }`）；zod 与 yaml 由 esbuild 内联进 `lib/index.js`，运行时零外部依赖。客户端同 `dsh-skill-mcp-panel` 的 `ctx.remote.$mount(CONTRIBUTION)` + identity codec 方式调用。`package.json` 不声明 `engines.dsh`，避免预发布版兼容性门控误伤。

## 8. 视觉与交互重设计（2026-12-16）

### 用户任务卡
- **谁**：在日常工作电脑上同时维护 50+ 个技能的 DSH 用户（开发者 / 自动化重度用户），桌面宽屏，亮色或暗色主题。
- **什么处境**：频繁在插件页查某个技能来自哪里、是否启用、正文写了什么，需要快速定位并偶尔停用 / 改内容 / 删除。
- **要完成什么**：按级别和工作区找到目标技能，读懂它的说明，做出启停、编辑或删除决定。
- **失败代价**：改错 / 删错技能导致会话能力缺失；编辑破坏 frontmatter 导致技能无法加载；系统技能误操作。
- **这一屏唯一最重要的事**：快速按级别 / 工作区找到技能并读懂正文。

### 视觉继承
- 不另立品牌风格，直接继承宿主 `--dsw-alias-*` 主题 token 与「连接器」列表页语言：白色 / 深灰底、单一强调色（用户 / 项目仅靠分组标题与中性徽标区分）、等宽字体仅用于路径与原文。
- 版式张力 2 / 动效强度 1 / 信息密度 4（管理列表，偏克制）。

### 实测对比度（getComputedStyle 取样 + WCAG 公式，2026-12-16）
| 用途 | 亮色（底色 #FFFFFF） | 暗色（底色 #151517） |
|---|---|---|
| 主文字 / 标题（label-primary） | 18.90:1 | 17.45:1 |
| 次级文字 / 描述 / 占位符 / 计数 / 元数据键（label-secondary） | 5.80:1 | 12.11:1 |
| 禁用徽标文字（label-primary 压 warn-tertiary 底） | 18.90:1 | 17.45:1 |
| 控件边框 / 图标（label-tertiary） | 3.71:1（非文字 ≥3） | 8.54:1（非文字 ≥3） |

> 调整前 label-tertiary 文字在亮色仅 3.71:1、停用徽标橙字仅 2.79:1，已改为 label-secondary / label-primary 并复测。

### 字阶（≤5 级）
| 级别 | 字号 / 字重 / 行高 | 用途 |
|---|---|---|
| 详情标题 | 16 / 600 / 24 | 技能名 |
| 列表标题 | 14 / 500 / 20 | 技能行名称 |
| 正文 | 13.5 / 400 / 22 | 阅读模式 Markdown 正文 |
| 辅助 | 13 / 400 / 18–20 | 描述、详情摘要 |
| 元信息 | 11–12 / 400 / 18–19 | 徽标、计数、路径、按钮小号 |

### 间距刻度
4 的倍数：4 / 8 / 12 / 16 / 20 / 24；行内边距 8–10，面板内边距 18–20，区块间距 14–20。

### 组件状态
- 按钮：default / hover（interactive-bg-hover）/ active（按下反馈）/ focus-visible（2px 实线 outline + 2px offset）/ disabled（opacity .5 + 不响应，进行中按钮文案改为「保存中… / 处理中…」）。
- 列表行：hover / active（背景 + 左侧 2px 强调条）/ focus-visible / 停用态（图标与名称弱化 + 「已停用」徽标）。
- 分段筛选与阅读模式切换：选中项白底 + 500 字重 + `aria-selected` / `aria-pressed`。
- 图标按钮（关闭详情 ×）带 `aria-label="关闭详情"` / `title`；装饰图标 `aria-hidden="true"`。
- 动效：仅 0.15s 以内背景 / 颜色过渡；`prefers-reduced-motion: reduce` 时全部关闭，不移除焦点环。

### 页面五态
| 处境 | 用户在想 | 界面回应 |
|---|---|---|
| 加载 | 「卡住了吗？」 | 保留工具栏，显示「正在读取技能…」；列表加载完成才替换 |
| 空（无技能） | 「是不是坏了？」 | 「暂无技能。」 |
| 空（筛选 / 工作区无结果） | 「选错了吗？」 | 「当前筛选下没有匹配的技能。」/「该工作区暂无技能。」+ 仍可切换筛选 |
| 错误 | 「还能救吗？」 | 原因 + 「重试」按钮 |
| 只读 / 禁用 | 「为什么改不了？」 | 徽标「只读」+ 说明「系统级技能只读，不能修改。」；停用技能显示提示条 |
| 成功 | 「保存了吗？」 | 顶部状态条「已保存。/ 已启停 / 已删除」，不打断操作 |

### 平台限制与发现页边界
- **标签顺序（已实现）**：`plugins.tab` 列表槽位按 `(priority, order)` 升序稳定排序。官方「连接器」「发现」都未设置 `order`（同为 0/0），且连接器先于发现登记。本插件在 `apply` 中订阅同步的 `slots/changed` 事件，连接器一登记就立即以 `order: 0` 登记技能；三者在稳定排序下的入列顺序为 连接器 → 技能 → 发现，最终标签栏为 **已安装 → 连接器 → 技能 → 发现**。若 profile 没有连接器，1.5s 兜底仍会登记技能。该顺序已连续 3 次全新加载验证。插件重装 / 停用再启用（HMR）时连接器与发现早已登记，本插件只能追加到末尾；为此在注册后及每次 slots/changed 的微任务里执行一次受保护的顺序修正：借助 slots 运行时内部 `_core` 把技能条目调到连接器之后、发现之前并 `markDirty` 触发重渲染。若未来 DSH 内部结构变化则静默退回（刷新后恢复顺序），已通过不刷新页面的停用 + 启用热重载回归测试。
- **发现页**：由 DSH 官方内置包 `@deepseek-ai/dsh-client-ui-plugin-market` 渲染，不归本插件所有；本插件不通过全局 CSS / DOM 改写它，以免主题或版本升级时破坏。若需精简，应向上游或单独补丁处理（建议：卡片默认只留图标、标题、单行描述、安装按钮；版本 / 作者 / 日期 / 标签折叠进详情；标签多选与排序收进筛选菜单）。
