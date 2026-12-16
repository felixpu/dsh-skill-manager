# dsh-skill-manager

DSH 插件：在**插件页**顶部新增「技能」标签，按 **系统 / 用户 / 项目** 三级查看与管理技能。

## 能力

- **分级查看**：全部 / 系统 / 用户 / 项目 四个筛选，带计数。
- **工作区分类**：项目级按所属工作区分组，每组显示工作区名称、路径与技能数；项目筛选下可再用下拉框只查看某个工作区。
- **标签位置**：插件页标签顺序为 **已安装 → 连接器 → 技能 → 发现**。
- **宿主一致的界面**：对齐插件页「连接器」的视觉语言——分段筛选、单行技能列表（图标磁贴 + 标题 + 单行描述）、无选中时不占空间的详情面板；支持亮色 / 暗色主题。
- **双阅读模式**：详情区默认「阅读」模式渲染 Markdown（标题、列表、代码块、表格、引用等），可一键切到「Markdown」查看原始文本（含 frontmatter）；编辑时切到阅读模式可预览未保存草稿。
- **易用性**：启用技能在前、停用技能沉到本分组 / 本工作区底部，分组标题显示停用数量；切换级别 / 工作区或搜索过滤掉当前选中项时自动关闭旧详情；再次点击已选中的技能行可收起详情。
- **系统级（只读）**：内置捆绑（bundled）、运行时注册、插件随包提供的技能，只展示原文与路径。
- **用户级与项目级**：启用 / 停用、编辑 `SKILL.md`、删除（二次确认）。
  - 用户级根目录：`~/.dsh/skills`、`~/.agents/skills`（及 `DSH_AGENTS_HOME`）。
  - 项目级根目录：每个已知工作区的 `<workspace>/.dsh/skills`、`<workspace>/.agents/skills`。
- **热生效**：停用即按框架约定改名为 `*.disabled`，启用改回；编辑校验 frontmatter 后原子写回；注册表 `skills/change` 事件驱动刷新。

## 安装

从 npm 安装（推荐）：

```sh
dsh plugin --profile web add @sometin/dsh-skill-manager
```

说明：npm 上未加 scope 的 `dsh-skill-manager` 已被其他作者占用，所以本插件发布在 `@sometin/dsh-skill-manager`。本地开发仍可用目录安装 `dsh plugin --profile web add /path/to/dsh-skill-manager`。

装完在**插件**页确认 `@sometin/dsh-skill-manager` 已启用；若宿主未自动重载，在插件管理里对该行切换一次启用，或重启 DSH。

## 开发

```sh
node build.mjs          # 宿主打包为 lib/index.js；客户端打包为 client/client.js
node test/host.test.mjs # 宿主扫描与 CRUD 单元测试（临时夹具，不碰真实技能）
node test/e2e-smoke.mjs # 只读端到端冒烟（需本机 3080 宿主与 playwright-core）
```

宿主包用 esbuild 内联了 zod / yaml，运行时不依赖 profile 的 node_modules；`lib/`、`client/` 是构建产物，按仓库约定一并入库。

## 使用

打开侧栏「插件」，顶部标签栏会出现「技能」：点选级别筛选、搜索、查看原文；用户级/项目级技能可启停、编辑、删除。

## 限制

- 第一版不提供新增/导入、迁移/分组。
- 仅管理 `~/.dsh/skills`、`~/.agents/skills` 与各已知工作区的 `.dsh/skills`、`.agents/skills`；`~/.claude/skills` 等其他目录不纳入。

## 设计文档

见 `docs/DESIGN.md`；详情页见 `docs/DETAIL.md`。
