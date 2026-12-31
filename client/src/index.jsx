/**
 * dsh-skill-manager 客户端半身：在插件页注册「技能」标签（SkillManagerTab），
 * 通过 Typert 远程服务 dshSkillManager 读写技能，并维护标签顺序。
 */
import * as React from 'react'
import { marked } from 'marked'

const NS = 'dshSkillManager'
const PANEL_TAB_ID = 'skills'

const zh = {
  tab: '技能',
  searchPlaceholder: '搜索技能',
  refresh: '刷新',
  loading: '正在读取技能…',
  loadFailed: '暂时无法读取技能列表。',
  retry: '重试',
  empty: '暂无技能。',
  emptyFilter: '当前筛选下没有匹配的技能。',
  filterAll: '全部',
  filterSystem: '系统',
  filterUser: '用户',
  filterProject: '项目',
  allWorkspaces: '全部工作区',
  workspaceFilterLabel: '工作区',
  workspaceEmpty: '该工作区暂无技能。',
  workspaceCount: '个工作区',
  disabledCount: '停用',
  groupSystem: '系统级',
  groupUser: '用户级',
  groupProject: '项目级',
  levelSystem: '系统',
  levelUser: '用户',
  levelProject: '项目',
  sourceBundled: '内置',
  sourceRuntime: '运行时',
  sourcePlugin: '插件提供',
  sourceUser: '用户目录',
  sourceWorkspace: '工作区',
  enabledTag: '已启用',
  disabledTag: '已停用',
  readOnlyTag: '只读',
  readOnlyHint: '系统级技能只读，不能修改。',
  selectHint: '在左侧选择一个技能查看详情。',
  detailLoading: '正在加载技能内容…',
  detailFailed: '技能内容加载失败。',
  detailEmpty: '该技能没有正文内容。',
  providerLabel: '来源',
  pathLabel: '路径',
  invocationLabel: '调用策略',
  modelInvocable: '模型可调用',
  modelInvocableOff: '模型不可调用',
  userInvocable: '用户可调用',
  userInvocableOff: '用户不可调用',
  enable: '启用',
  disable: '停用',
  edit: '编辑',
  save: '保存',
  cancel: '取消',
  saving: '保存中…',
  actionBusy: '处理中…',
  delete: '删除',
  confirmDelete: '确认删除',
  deleteConfirmHint: '删除后无法恢复；目录束会连同目录一起删除。',
  saved: '已保存。',
  enabledDone: '已启用。',
  disabledDone: '已停用，已移至当前分组底部。',
  deletedDone: '已删除。',
  opFailed: '操作失败：',
  rewriteHint: '保存前会校验 YAML frontmatter，且技能名不可更改。',
  previewHint: '正在预览未保存的修改，切回 Markdown 可继续编辑。',
  countLabel: '个',
  disabledBanner: '该技能当前已停用，不会出现在模型或用户的技能目录中。',
  viewModeLabel: '阅读模式',
  modeReading: '阅读',
  modeMarkdown: 'Markdown',
  closeDetail: '关闭详情',
  detailTitle: '技能详情',
  readFailed: '无法解析 Markdown，已显示原文。',
  clearFilters: '清除筛选',
  discardTitle: '有未保存的修改',
  discardBody: '当前技能有未保存的修改，继续操作将丢弃这些修改。',
  discardConfirm: '放弃修改并继续',
  discardCancel: '继续编辑',
}

const en = {
  tab: 'Skills',
  searchPlaceholder: 'Search skills',
  refresh: 'Refresh',
  loading: 'Loading skills…',
  loadFailed: 'Unable to load skills.',
  retry: 'Retry',
  empty: 'No skills.',
  emptyFilter: 'No skills match the current filter.',
  filterAll: 'All',
  filterSystem: 'System',
  filterUser: 'User',
  filterProject: 'Project',
  allWorkspaces: 'All workspaces',
  workspaceFilterLabel: 'Workspace',
  workspaceEmpty: 'This workspace has no skills.',
  workspaceCount: 'workspaces',
  disabledCount: 'disabled',
  groupSystem: 'System',
  groupUser: 'User',
  groupProject: 'Project',
  levelSystem: 'System',
  levelUser: 'User',
  levelProject: 'Project',
  sourceBundled: 'Bundled',
  sourceRuntime: 'Runtime',
  sourcePlugin: 'Plugin',
  sourceUser: 'User directory',
  sourceWorkspace: 'Workspace',
  enabledTag: 'Enabled',
  disabledTag: 'Disabled',
  readOnlyTag: 'Read-only',
  readOnlyHint: 'System skills are read-only.',
  selectHint: 'Select a skill to see details.',
  detailLoading: 'Loading skill content…',
  detailFailed: 'Failed to load skill content.',
  detailEmpty: 'This skill has no content.',
  providerLabel: 'Source',
  pathLabel: 'Path',
  invocationLabel: 'Invocation',
  modelInvocable: 'Model invocable',
  modelInvocableOff: 'Not model invocable',
  userInvocable: 'User invocable',
  userInvocableOff: 'Not user invocable',
  enable: 'Enable',
  disable: 'Disable',
  edit: 'Edit',
  save: 'Save',
  cancel: 'Cancel',
  saving: 'Saving…',
  actionBusy: 'Working…',
  delete: 'Delete',
  confirmDelete: 'Confirm delete',
  deleteConfirmHint: 'This cannot be undone. A directory bundle is removed with its directory.',
  saved: 'Saved.',
  enabledDone: 'Enabled.',
  disabledDone: 'Disabled and moved to the bottom of its group.',
  deletedDone: 'Deleted.',
  opFailed: 'Action failed: ',
  rewriteHint: 'Saving validates the YAML frontmatter and keeps the skill name unchanged.',
  previewHint: 'Previewing unsaved changes. Switch back to Markdown to keep editing.',
  countLabel: '',
  disabledBanner: 'This skill is disabled and is not advertised to models or users.',
  viewModeLabel: 'Reading mode',
  modeReading: 'Reading',
  modeMarkdown: 'Markdown',
  closeDetail: 'Close details',
  detailTitle: 'Skill details',
  readFailed: 'Markdown could not be parsed; showing the source instead.',
  clearFilters: 'Clear filters',
  discardTitle: 'Unsaved changes',
  discardBody: 'This skill has unsaved changes. Continuing will discard them.',
  discardConfirm: 'Discard and continue',
  discardCancel: 'Keep editing',
}

const identityCodec = (symbol) => ({ mode: 'strict', typeSymbol: symbol, create: () => ({ parse: (v) => v }) })
const c = (symbol) => identityCodec('dsh-skill-manager#' + symbol)

const CONTRIBUTION = {
  package: '@sometin/dsh-skill-manager',
  descriptors: [
    {
      id: 'dsh-skill-manager#dshSkillManager/list',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'list',
      invocation: { kind: 'direct' },
      parameters: [],
      result: c('ListResult'),
    },
    {
      id: 'dsh-skill-manager#dshSkillManager/workspaces',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'workspaces',
      invocation: { kind: 'direct' },
      parameters: [],
      result: c('WorkspacesResult'),
    },
    {
      id: 'dsh-skill-manager#dshSkillManager/detail',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'detail',
      invocation: { kind: 'direct' },
      parameters: [
        { name: 'name', wire: 'name', source: 'json', codec: c('Name') },
        { name: 'level', wire: 'level', source: 'json', codec: c('Level') },
        { name: 'root', wire: 'root', source: 'json', acceptsUndefined: true, codec: c('Root') },
      ],
      result: c('DetailResult'),
    },
    {
      id: 'dsh-skill-manager#dshSkillManager/setEnabled',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'setEnabled',
      invocation: { kind: 'direct' },
      parameters: [
        { name: 'name', wire: 'name', source: 'json', codec: c('Name') },
        { name: 'level', wire: 'level', source: 'json', codec: c('WritableScope') },
        { name: 'root', wire: 'root', source: 'json', acceptsUndefined: true, codec: c('Root') },
        { name: 'enabled', wire: 'enabled', source: 'json', codec: c('Enabled') },
      ],
      result: c('SetEnabledResult'),
    },
    {
      id: 'dsh-skill-manager#dshSkillManager/update',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'update',
      invocation: { kind: 'direct' },
      parameters: [
        { name: 'name', wire: 'name', source: 'json', codec: c('Name') },
        { name: 'level', wire: 'level', source: 'json', codec: c('WritableScope') },
        { name: 'root', wire: 'root', source: 'json', acceptsUndefined: true, codec: c('Root') },
        { name: 'content', wire: 'content', source: 'json', codec: c('Content') },
      ],
      result: c('UpdateResult'),
    },
    {
      id: 'dsh-skill-manager#dshSkillManager/delete',
      service: 'dshSkillManager',
      namespace: 'dshSkillManager',
      method: 'delete',
      invocation: { kind: 'direct' },
      parameters: [
        { name: 'name', wire: 'name', source: 'json', codec: c('Name') },
        { name: 'level', wire: 'level', source: 'json', codec: c('WritableScope') },
        { name: 'root', wire: 'root', source: 'json', acceptsUndefined: true, codec: c('Root') },
      ],
      result: c('DeleteResult'),
    },
  ],
}

const STYLE = `
.dskm-root{box-sizing:border-box;width:100%;max-width:1120px;margin:0 auto;display:flex;flex-direction:column;gap:16px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
.dskm-root *{box-sizing:border-box}
.dskm-root button:focus-visible,.dskm-root input:focus-visible,.dskm-root select:focus-visible,.dskm-root textarea:focus-visible,.dskm-root a:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));outline-offset:2px}
.dskm-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.dskm-toolbar-right{display:flex;align-items:center;gap:8px;flex:1 1 260px;justify-content:flex-end;min-width:0}
.dskm-segs{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:10px;background:var(--dsw-alias-bg-layer-2);flex:0 0 auto}
.dskm-seg{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 11px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12.5px;line-height:18px;cursor:pointer;white-space:nowrap}
.dskm-seg:hover{color:var(--dsw-alias-label-primary)}
.dskm-seg[data-active="true"]{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-weight:500;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.dskm-seg-count{font-size:11px;font-weight:400;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}
.dskm-search-wrap{position:relative;display:flex;align-items:center;flex:1 1 160px;max-width:280px;min-width:120px}
.dskm-search-icon{position:absolute;left:10px;color:var(--dsw-alias-label-secondary);pointer-events:none}
.dskm-search{width:100%;height:32px;padding:0 10px 0 30px;border:1px solid var(--dsw-alias-label-tertiary);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;outline:none}
.dskm-search::placeholder{color:var(--dsw-alias-label-secondary)}
.dskm-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:32px;padding:0 12px;border-radius:8px;border:1px solid var(--dsw-alias-label-tertiary);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;line-height:18px;cursor:pointer;white-space:nowrap}
.dskm-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
.dskm-btn:disabled{opacity:.5;cursor:not-allowed}
.dskm-btn-primary{background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));border-color:transparent;color:var(--dsw-alias-label-primary-inverted, #fff)}
.dskm-btn-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary))}
.dskm-btn-danger{color:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary)}
.dskm-btn-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger, var(--dsw-alias-bg-layer-2))}
.dskm-btn-sm{height:28px;padding:0 10px;font-size:12px}
.dskm-icon-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex:0 0 auto}
.dskm-icon-btn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dskm-ws-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:-4px;font-size:12.5px;color:var(--dsw-alias-label-secondary)}
.dskm-ws-label{white-space:nowrap}
.dskm-select{height:30px;max-width:320px;padding:0 8px;border:1px solid var(--dsw-alias-label-tertiary);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;outline:none}
.dskm-notice{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:8px;font-size:12.5px;line-height:18px;background:var(--dsw-alias-state-warn-tertiary, var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary)}
.dskm-notice-ok{background:var(--dsw-alias-state-success-tertiary, var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary)}
.dskm-notice-err{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-state-error-primary)}
.dskm-body{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:start}
.dskm-body[data-detail="open"]{grid-template-columns:minmax(280px,360px) minmax(0,1fr)}
.dskm-list{display:flex;flex-direction:column;gap:6px;max-height:calc(100vh - 240px);min-height:240px;overflow:auto;padding-right:2px}
.dskm-section{display:flex;flex-direction:column;gap:2px}
.dskm-section + .dskm-section{margin-top:14px}
.dskm-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0;padding:6px 0 4px}
.dskm-section-title-wrap{display:flex;align-items:baseline;gap:8px;min-width:0;flex:0 0 auto}
.dskm-section-title{margin:0;font-size:13px;line-height:20px;font-weight:500;color:var(--dsw-alias-label-primary);white-space:nowrap}
.dskm-section[data-sub="true"] .dskm-section-title{font-size:12.5px;color:var(--dsw-alias-label-secondary)}
.dskm-section-count{font-size:12px;font-weight:400;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap}
.dskm-section-meta{flex:1 1 auto;min-width:0;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
.dskm-item{display:flex;align-items:center;gap:14px;width:100%;margin:0;padding:8px 10px;border:0;border-radius:12px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}
.dskm-item:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dskm-item[data-active="true"]{background:var(--dsw-alias-interactive-bg-hover);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}
.dskm-item[data-disabled="true"] .dskm-item-name{color:var(--dsw-alias-label-secondary)}
.dskm-item-icon{display:inline-flex;flex:none;align-items:center;justify-content:center;width:44px;height:44px;border:0.5px solid var(--dsw-alias-border-l3);border-radius:12px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-base)}
.dskm-item[data-disabled="true"] .dskm-item-icon{color:var(--dsw-alias-label-secondary)}
.dskm-item-main{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto}
.dskm-item-titleline{display:flex;align-items:center;gap:6px;min-width:0}
.dskm-item-name{font-size:14px;line-height:20px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dskm-item-desc{font-size:13px;line-height:18px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dskm-chevron{flex:none;color:var(--dsw-alias-label-secondary)}
.dskm-badge{display:inline-flex;align-items:center;height:18px;padding:0 6px;border-radius:5px;font-size:11px;line-height:18px;font-weight:400;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);white-space:nowrap}
.dskm-badge-off{background:var(--dsw-alias-state-warn-tertiary, var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary)}
.dskm-detail{display:flex;flex-direction:column;gap:12px;min-width:0;padding:18px 20px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-base);position:sticky;top:12px}
.dskm-detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.dskm-detail-title-wrap{display:flex;flex-direction:column;gap:4px;min-width:0}
.dskm-detail-titleline{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}
.dskm-detail-name{margin:0;font-size:16px;line-height:24px;font-weight:600;word-break:break-all}
.dskm-detail-desc{margin:0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
.dskm-meta{display:flex;flex-direction:column}
.dskm-meta-row{display:flex;align-items:flex-start;gap:12px;padding:6px 0;border-bottom:0.5px solid var(--dsw-alias-border-l2);font-size:12.5px;line-height:19px}
.dskm-meta-row:last-child{border-bottom:0}
.dskm-meta-key{flex:0 0 60px;color:var(--dsw-alias-label-secondary)}
.dskm-meta-val{flex:1 1 auto;min-width:0;color:var(--dsw-alias-label-secondary);word-break:break-all}
.dskm-meta-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px}
.dskm-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.dskm-actions-left{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dskm-viewtoggle{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:9px;background:var(--dsw-alias-bg-layer-2);flex:0 0 auto}
.dskm-vtab{display:inline-flex;align-items:center;height:26px;padding:0 10px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:18px;cursor:pointer;white-space:nowrap}
.dskm-vtab:hover{color:var(--dsw-alias-label-primary)}
.dskm-vtab[data-active="true"]{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-weight:500;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.dskm-hint{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.dskm-confirm{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:1px solid var(--dsw-alias-state-error-primary);border-radius:8px;background:var(--dsw-alias-bg-layer-2)}
.dskm-confirm-text{font-size:12.5px;line-height:18px;color:var(--dsw-alias-state-error-primary)}
.dskm-confirm-actions{display:flex;gap:8px;flex-wrap:wrap}
.dskm-empty{border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;padding:28px 16px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:12.5px}
.dskm-status{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-secondary);font-size:12.5px;padding:8px 0}
.dskm-pre{margin:0;padding:12px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:19px;white-space:pre-wrap;word-break:break-word;overflow:auto;max-height:min(52vh,560px)}
.dskm-editor{width:100%;min-height:340px;max-height:60vh;resize:vertical;padding:12px;border-radius:8px;border:1px solid var(--dsw-alias-label-tertiary);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:19px;outline:none;tab-size:2}
.dskm-reading{max-height:min(52vh,560px);overflow:auto;padding-right:4px;font-size:13.5px;line-height:22px;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
.dskm-reading .dskm-md-h1{font-size:20px;line-height:28px;font-weight:600;margin:0 0 12px}
.dskm-reading .dskm-md-h2{font-size:16px;line-height:24px;font-weight:600;margin:20px 0 8px;padding-bottom:4px;border-bottom:0.5px solid var(--dsw-alias-border-l2)}
.dskm-reading .dskm-md-h3{font-size:14px;line-height:22px;font-weight:600;margin:16px 0 6px}
.dskm-reading .dskm-md-h4,.dskm-reading .dskm-md-h5,.dskm-reading .dskm-md-h6{font-size:13.5px;line-height:22px;font-weight:600;margin:14px 0 4px}
.dskm-reading .dskm-md-p{margin:0 0 10px}
.dskm-reading .dskm-md-list{margin:0 0 10px;padding-left:20px}
.dskm-reading .dskm-md-list li{margin:3px 0}
.dskm-reading .dskm-md-list li > .dskm-md-p{margin:0 0 4px}
.dskm-reading .dskm-md-pre{margin:0 0 12px;padding:12px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:19px;overflow:auto;white-space:pre}
.dskm-reading .dskm-md-code{padding:1px 5px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}
.dskm-reading .dskm-md-quote{margin:0 0 12px;padding:2px 0 2px 12px;border-left:2px solid var(--dsw-alias-border-l3);color:var(--dsw-alias-label-secondary)}
.dskm-reading .dskm-md-hr{border:0;border-top:0.5px solid var(--dsw-alias-border-l2);margin:16px 0}
.dskm-reading .dskm-md-link{color:var(--dsw-alias-link);text-decoration:none}
.dskm-reading .dskm-md-link:hover{text-decoration:underline}
.dskm-reading .dskm-md-img{max-width:100%;height:auto;border-radius:8px}
.dskm-reading .dskm-md-tablewrap{overflow:auto;margin:0 0 12px}
.dskm-reading .dskm-md-table{border-collapse:collapse;font-size:12.5px;line-height:19px}
.dskm-reading .dskm-md-table th,.dskm-reading .dskm-md-table td{padding:6px 10px;border:0.5px solid var(--dsw-alias-border-l2);text-align:left;vertical-align:top}
.dskm-reading .dskm-md-table th{font-weight:500;background:var(--dsw-alias-bg-layer-2)}
@media (max-width:820px){.dskm-body[data-detail="open"]{grid-template-columns:1fr}.dskm-detail{position:static}.dskm-list{max-height:340px}.dskm-search-wrap{max-width:none}}
@media (prefers-reduced-motion:reduce){.dskm-root *{transition:none!important;animation:none!important}}
`

function levelLabel(t, level) {
  return level === 'system' ? t('levelSystem') : level === 'user' ? t('levelUser') : t('levelProject')
}

function groupTitle(t, level) {
  return level === 'system' ? t('groupSystem') : level === 'user' ? t('groupUser') : t('groupProject')
}

function systemSourceLabel(t, row) {
  if (row.source === 'bundled') return t('sourceBundled')
  if (row.source === 'runtime') return t('sourceRuntime')
  return t('sourcePlugin') + (row.provider ? ' · ' + row.provider : '')
}

function workspaceName(path) {
  if (!path) return ''
  const parts = String(path).split(/[\\/]/).filter(Boolean)
  return parts.length > 0 ? parts[parts.length - 1] : path
}

function rowKey(row) {
  return row.level + '\u0000' + row.root + '\u0000' + row.name
}

function rowMatchesQuery(row, rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase()
  if (q === '') return true
  const haystack = [row.name, row.description, row.whenToUse || '', row.workspace ? workspaceName(row.workspace) : '', row.workspace || ''].join(' ').toLowerCase()
  return haystack.includes(q)
}

/** 去掉 YAML frontmatter，返回正文。 */
function stripFrontmatter(raw) {
  const text = String(raw || '').replace(/\r\n?/g, '\n')
  if (!text.startsWith('---')) return text
  const firstEnd = text.indexOf('\n')
  if (firstEnd === -1) return text
  const closing = text.indexOf('\n---', firstEnd + 1)
  if (closing === -1) return text
  const at = text.indexOf('\n', closing + 4)
  return at === -1 ? '' : text.slice(at + 1)
}

/** 仅允许 http(s) / mailto 与 # 锚点链接，其余回退为 #。 */
function safeHref(href) {
  const value = String(href || '').trim()
  if (/^(https?:|mailto:)/i.test(value)) return value
  if (value.startsWith('#')) return value
  return '#'
}

function renderInline(tokens, prefix) {
  if (!Array.isArray(tokens)) return null
  return tokens.map((tok, index) => {
    const key = prefix + index
    switch (tok.type) {
      case 'text':
        return tok.tokens && tok.tokens.length > 0 ? <React.Fragment key={key}>{renderInline(tok.tokens, key + '-')}</React.Fragment> : (tok.text ?? null)
      case 'escape':
        return <React.Fragment key={key}>{tok.text}</React.Fragment>
      case 'strong':
        return <strong key={key}>{renderInline(tok.tokens, key + '-')}</strong>
      case 'em':
        return <em key={key}>{renderInline(tok.tokens, key + '-')}</em>
      case 'del':
        return <del key={key}>{renderInline(tok.tokens, key + '-')}</del>
      case 'codespan':
        return <code key={key} className="dskm-md-code">{tok.text}</code>
      case 'link': {
        const href = safeHref(tok.href)
        return <a key={key} className="dskm-md-link" href={href} target="_blank" rel="noreferrer noopener">{renderInline(tok.tokens, key + '-')}</a>
      }
      case 'image': {
        const src = safeHref(tok.href)
        return <img key={key} className="dskm-md-img" src={src} alt={tok.text || ''} loading="lazy" />
      }
      case 'br':
        return <br key={key} />
      case 'html':
        return <React.Fragment key={key}>{tok.text}</React.Fragment>
      default:
        return tok.text !== undefined ? <React.Fragment key={key}>{tok.text}</React.Fragment> : null
    }
  })
}

function renderBlocks(tokens, prefix) {
  if (!Array.isArray(tokens)) return null
  return tokens.map((tok, index) => {
    const key = prefix + index
    switch (tok.type) {
      case 'space':
        return null
      case 'heading': {
        const depth = Math.min(6, Math.max(1, Number(tok.depth) || 1))
        const Tag = 'h' + depth
        return <Tag key={key} className={'dskm-md-h' + depth}>{renderInline(tok.tokens, key + '-')}</Tag>
      }
      case 'paragraph':
        return <p key={key} className="dskm-md-p">{renderInline(tok.tokens, key + '-')}</p>
      case 'text':
        return <p key={key} className="dskm-md-p">{tok.tokens && tok.tokens.length > 0 ? renderInline(tok.tokens, key + '-') : tok.text}</p>
      case 'code':
        return <pre key={key} className="dskm-md-pre" data-lang={tok.lang || undefined}><code>{tok.text}</code></pre>
      case 'blockquote':
        return <blockquote key={key} className="dskm-md-quote">{renderBlocks(tok.tokens, key + '-')}</blockquote>
      case 'list': {
        const Tag = tok.ordered ? 'ol' : 'ul'
        return (
          <Tag key={key} className="dskm-md-list" start={tok.ordered && Number(tok.start) > 1 ? Number(tok.start) : undefined}>
            {(tok.items || []).map((item, itemIndex) => (
              <li key={itemIndex}>{item.tokens && item.tokens.length > 0 ? renderBlocks(item.tokens, key + '-' + itemIndex + '-') : item.text}</li>
            ))}
          </Tag>
        )
      }
      case 'hr':
        return <hr key={key} className="dskm-md-hr" />
      case 'table':
        return (
          <div key={key} className="dskm-md-tablewrap">
            <table className="dskm-md-table">
              <thead>
                <tr>{(tok.header || []).map((cell, ci) => <th key={ci}>{renderInline(cell.tokens, key + '-h' + ci + '-')}</th>)}</tr>
              </thead>
              <tbody>
                {(tok.rows || []).map((row, ri) => (
                  <tr key={ri}>{(row || []).map((cell, ci) => <td key={ci}>{renderInline(cell.tokens, key + '-r' + ri + 'c' + ci + '-')}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      case 'html':
        return <p key={key} className="dskm-md-p">{tok.text}</p>
      default:
        return tok.text ? <p key={key} className="dskm-md-p">{tok.text}</p> : null
    }
  })
}

function SkillManagerTab(props) {
  const t = (key) => {
    try {
      const value = props.t ? props.t(key) : undefined
      if (typeof value === 'string' && value.length > 0) return value
    } catch {
      // 回退到内置字典
    }
    return zh[key] ?? key
  }
  const api = props.api
  const [state, setState] = React.useState({ status: 'loading', rows: [], workspaces: [] })
  const [filter, setFilter] = React.useState('all')
  const [workspaceFilter, setWorkspaceFilter] = React.useState('all')
  const [query, setQuery] = React.useState('')
  const [selected, setSelected] = React.useState(null)
  const [detail, setDetail] = React.useState({ status: 'idle', data: null })
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [confirming, setConfirming] = React.useState(false)
  const [notice, setNotice] = React.useState(null)
  const [viewMode, setViewMode] = React.useState('reading')
  const [pendingDiscard, setPendingDiscard] = React.useState(null)
  const alive = React.useRef(true)
  const detailSeq = React.useRef(0)
  const busyStateRef = React.useRef({ editing: false, busy: false, confirming: false, pending: false })
  busyStateRef.current = { editing, busy, confirming, pending: pendingDiscard !== null }
  React.useEffect(() => () => { alive.current = false }, [])

  const load = React.useCallback(async (options = {}) => {
    const silent = options && options.silent === true
    if (!silent) setState((s) => ({ ...s, status: 'loading' }))
    try {
      const value = await api.list()
      if (!alive.current) return
      setState({ status: 'ready', rows: Array.isArray(value.skills) ? value.skills : [], workspaces: Array.isArray(value.workspaces) ? value.workspaces : [] })
    } catch (error) {
      if (!alive.current || silent) return
      setState((s) => ({ ...s, status: 'error', error: error instanceof Error ? error.message : String(error) }))
    }
  }, [api])

  React.useEffect(() => { load() }, [load])

  // 自动刷新：页面重新获得焦点 / 回到可见时，以及每 20 秒一次的兜底轮询。
  // 编辑、操作进行中或有待确认的放弃草稿提示时跳过，避免打断输入与误丢草稿。
  React.useEffect(() => {
    const refreshIfIdle = () => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return
      const flags = busyStateRef.current
      if (flags.editing || flags.busy || flags.confirming || flags.pending) return
      void load({ silent: true })
    }
    const onFocus = () => refreshIfIdle()
    const onVisibility = () => { if (document.visibilityState === 'visible') refreshIfIdle() }
    const timer = setInterval(refreshIfIdle, 20000)
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [load])

  const openDetail = React.useCallback(async (row) => {
    const seq = ++detailSeq.current
    setPendingDiscard(null)
    setSelected(row)
    setEditing(false)
    setConfirming(false)
    setDraft('')
    setNotice(null)
    setDetail({ status: 'loading', data: null })
    try {
      const value = await api.detail(row.name, row.level, row.root || undefined)
      if (!alive.current || seq !== detailSeq.current) return
      if (value.skill === null || value.skill === undefined) {
        setDetail({ status: 'error', error: '' })
      } else {
        setDetail({ status: 'ready', data: value.skill })
      }
    } catch (error) {
      if (!alive.current || seq !== detailSeq.current) return
      setDetail({ status: 'error', error: error instanceof Error ? error.message : String(error) })
    }
  }, [api])

  // 关闭详情：递增序号让仍在途的详情请求失效，避免旧响应回填到新选择上。
  const closeDetail = React.useCallback(() => {
    detailSeq.current += 1
    setSelected(null)
    setPendingDiscard(null)
    setDetail({ status: 'idle', data: null })
    setEditing(false)
    setConfirming(false)
    setDraft('')
    setNotice(null)
  }, [])

  const counts = React.useMemo(() => {
    const base = { all: state.rows.length, system: 0, user: 0, project: 0 }
    for (const row of state.rows) {
      if (row.level === 'system') base.system += 1
      else if (row.level === 'user') base.user += 1
      else if (row.level === 'project') base.project += 1
    }
    return base
  }, [state.rows])

  const visible = React.useMemo(() => {
    return state.rows.filter((row) => {
      if (filter !== 'all' && row.level !== filter) return false
      if (filter === 'project' && workspaceFilter !== 'all' && row.workspace !== workspaceFilter) return false
      return rowMatchesQuery(row, query)
    })
  }, [state.rows, filter, workspaceFilter, query])

  // 项目级技能按工作区聚合：工作区来自宿主枚举的已知工作区，顺序按名称。
  const projectWorkspaces = React.useMemo(() => {
    const countsByWs = new Map()
    for (const row of state.rows) {
      if (row.level === 'project' && row.workspace) countsByWs.set(row.workspace, (countsByWs.get(row.workspace) || 0) + 1)
    }
    const labels = new Map(state.workspaces.map((ws) => [ws.path, ws.label]))
    return [...countsByWs.entries()]
      .map(([path, count]) => ({ path, label: labels.get(path) || workspaceName(path) || path, count }))
      .sort((a, b) => a.label.localeCompare(b.label) || a.path.localeCompare(b.path))
  }, [state.rows, state.workspaces])

  React.useEffect(() => {
    if (workspaceFilter !== 'all' && !projectWorkspaces.some((ws) => ws.path === workspaceFilter)) setWorkspaceFilter('all')
  }, [projectWorkspaces, workspaceFilter])

  // 分组规则：
  //  - 「项目」筛选：只按工作区分组；
  //  - 「全部」：先按系统级 / 用户级 / 项目级分组，项目级内部再按工作区分组；
  //  - 「系统」/「用户」：单组。
  const groups = React.useMemo(() => {
    const levels = filter === 'project' ? ['project'] : filter === 'all' ? ['system', 'user', 'project'] : [filter]
    const labels = new Map(state.workspaces.map((ws) => [ws.path, ws.label]))
    const out = []
    for (const level of levels) {
      // 启用的技能排前，停用的沉到本分组 / 本工作区底部；同状态按名称排序。
      const rows = visible
        .filter((row) => row.level === level)
        .sort((a, b) => Number(b.enabled) - Number(a.enabled) || a.name.localeCompare(b.name))
      if (rows.length === 0) continue
      const disabled = rows.reduce((n, row) => n + (row.enabled ? 0 : 1), 0)
      if (level === 'project') {
        const map = new Map()
        for (const row of rows) {
          const path = row.workspace || ''
          if (!map.has(path)) map.set(path, { path, label: labels.get(path) || workspaceName(path) || path, rows: [], disabled: 0 })
          const bucket = map.get(path)
          bucket.rows.push(row)
          if (!row.enabled) bucket.disabled += 1
        }
        const workspaces = [...map.values()].sort((a, b) => a.label.localeCompare(b.label) || a.path.localeCompare(b.path))
        out.push({ key: 'level:' + level, level, total: rows.length, disabled, rows: null, workspaces })
      } else {
        out.push({ key: 'level:' + level, level, total: rows.length, disabled, rows, workspaces: null })
      }
    }
    return out
  }, [visible, filter, state.workspaces])

  // 选中的技能一旦不在当前可见列表（切换级别 / 工作区 / 搜索词后）就自动关闭详情，
  // 避免右侧残留与当前筛选无关的明细；若正在编辑且有未保存改动，先提示确认。
  React.useEffect(() => {
    if (selected === null) return
    const stillVisible = visible.some((row) => row.level === selected.level && row.root === selected.root && row.name === selected.name)
    if (stillVisible) return
    const dirty = editing && detail.status === 'ready' && detail.data !== null && draft !== detail.data.content
    if (dirty) setPendingDiscard({ action: closeDetail })
    else closeDetail()
  }, [visible, selected, closeDetail, editing, draft, detail])

  const fail = (error) => {
    setNotice({ kind: 'err', text: t('opFailed') + (error instanceof Error ? error.message : String(error)) })
  }

  const doToggle = async () => {
    if (!selected || !detail.data || busy) return
    setBusy(true)
    setNotice(null)
    try {
      const next = !detail.data.enabled
      await api.setEnabled(selected.name, selected.level, selected.root || undefined, next)
      await load()
      setDetail((d) => ({ ...d, data: { ...d.data, enabled: next } }))
      setNotice({ kind: 'ok', text: next ? t('enabledDone') : t('disabledDone') })
    } catch (error) {
      fail(error)
    } finally {
      if (alive.current) setBusy(false)
    }
  }

  const startEdit = () => {
    if (!detail.data || detail.data.readOnly) return
    setDraft(detail.data.content)
    setEditing(true)
    setConfirming(false)
    setPendingDiscard(null)
    setNotice(null)
    setViewMode('markdown')
  }

  const cancelEdit = () => {
    setPendingDiscard(null)
    setEditing(false)
    setDraft('')
  }

  const doSave = async () => {
    if (!selected || !detail.data || busy) return
    setBusy(true)
    setNotice(null)
    try {
      await api.update(selected.name, selected.level, selected.root || undefined, draft)
      const fresh = await api.detail(selected.name, selected.level, selected.root || undefined)
      const rowsValue = await api.list()
      if (!alive.current) return
      if (Array.isArray(rowsValue.skills)) {
        setState({ status: 'ready', rows: rowsValue.skills, workspaces: Array.isArray(rowsValue.workspaces) ? rowsValue.workspaces : state.workspaces })
      }
      if (fresh.skill) setDetail({ status: 'ready', data: fresh.skill })
      setPendingDiscard(null)
      setEditing(false)
      setDraft('')
      setViewMode('reading')
      setNotice({ kind: 'ok', text: t('saved') })
    } catch (error) {
      fail(error)
    } finally {
      if (alive.current) setBusy(false)
    }
  }

  const doDelete = async () => {
    if (!selected || busy) return
    setBusy(true)
    setNotice(null)
    try {
      await api.delete(selected.name, selected.level, selected.root || undefined)
      const rowsValue = await api.list()
      if (!alive.current) return
      setState({ status: 'ready', rows: Array.isArray(rowsValue.skills) ? rowsValue.skills : [], workspaces: Array.isArray(rowsValue.workspaces) ? rowsValue.workspaces : [] })
      setSelected(null)
      setDetail({ status: 'idle', data: null })
      setConfirming(false)
      setEditing(false)
      setDraft('')
      setNotice({ kind: 'ok', text: t('deletedDone') })
    } catch (error) {
      fail(error)
    } finally {
      if (alive.current) setBusy(false)
    }
  }

  const filterItems = [
    { id: 'all', label: t('filterAll') },
    { id: 'system', label: t('filterSystem') },
    { id: 'user', label: t('filterUser') },
    { id: 'project', label: t('filterProject') },
  ]

  const detailData = detail.status === 'ready' ? detail.data : null
  const mdSource = editing ? draft : (detailData ? detailData.content : '')
  const mdResult = React.useMemo(() => {
    if (viewMode !== 'reading') return null
    try {
      return { ok: true, tokens: marked.lexer(stripFrontmatter(mdSource)) }
    } catch {
      return { ok: false, tokens: null }
    }
  }, [mdSource, viewMode])

  const isDirty = editing && detailData !== null && detailData.level !== 'system' && draft !== detailData.content

  // 有未保存修改时拦截会丢弃草稿的导航 / 关闭操作，由用户确认后再继续。
  const guardUnsaved = (action) => {
    if (!isDirty) {
      action()
      return
    }
    setPendingDiscard({ action })
  }

  const confirmDiscard = () => {
    const pending = pendingDiscard
    setPendingDiscard(null)
    if (!pending) return
    setEditing(false)
    setDraft('')
    pending.action()
  }

  const cancelDiscard = () => setPendingDiscard(null)

  // 编辑草稿存在时，关闭浏览器标签 / 刷新前由浏览器弹出离开确认。
  React.useEffect(() => {
    if (!isDirty) return undefined
    const handler = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [isDirty])

  const renderRow = (row) => {
    const active = selected && selected.level === row.level && selected.root === row.root && selected.name === row.name
    return (
      <button key={rowKey(row)} type="button" role="listitem" className="dskm-item" data-active={active ? 'true' : 'false'} data-disabled={row.enabled ? 'false' : 'true'} data-skill-name={row.name} data-skill-level={row.level} data-workspace={row.workspace || ''} onClick={() => { if (active) guardUnsaved(closeDetail); else guardUnsaved(() => openDetail(row)) }}>
        <span className="dskm-item-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 3.8h6.2L18 8.6v10.6a1.6 1.6 0 0 1-1.6 1.6H7a1.6 1.6 0 0 1-1.6-1.6V5.4A1.6 1.6 0 0 1 7 3.8Z" />
            <path d="M13 3.8v5h5" />
            <path d="M8.6 12h6.8M8.6 15.2h4.4" />
          </svg>
        </span>
        <span className="dskm-item-main">
          <span className="dskm-item-titleline">
            <span className="dskm-item-name">{row.name}</span>
            {!row.enabled ? <span className="dskm-badge dskm-badge-off">{t('disabledTag')}</span> : null}
          </span>
          {row.description ? <span className="dskm-item-desc">{row.description}</span> : null}
        </span>
        <svg className="dskm-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    )
  }

  const renderWorkspaceGroup = (ws, isSub) => (
    <div key={ws.path || ws.label} className="dskm-ws-group" data-workspace={ws.path}>
      <div className="dskm-section-head" data-sub={isSub ? 'true' : 'false'}>
        <div className="dskm-section-title-wrap">
          <h4 className="dskm-section-title dskm-ws-name">{ws.label}</h4>
          <span className="dskm-section-count dskm-ws-count">{ws.rows.length}{ws.disabled > 0 ? ' · ' + ws.disabled + ' ' + t('disabledCount') : ''}</span>
        </div>
        {ws.path ? <span className="dskm-section-meta dskm-ws-path" title={ws.path}>{ws.path}</span> : null}
      </div>
      {ws.rows.map(renderRow)}
    </div>
  )

  const detailSourceText = detailData === null
    ? ''
    : detailData.level === 'system'
      ? systemSourceLabel(t, detailData)
      : detailData.level === 'project'
        ? t('sourceWorkspace') + (selected && selected.workspace ? ' · ' + workspaceName(selected.workspace) : '')
        : t('sourceUser')

  return (
    <div className="dskm-root" data-dsh-skill-manager="true">
      <style>{STYLE}</style>

      <div className="dskm-toolbar">
        <div className="dskm-segs" role="tablist" aria-label={t('tab')}>
          {filterItems.map((item) => (
            <button key={item.id} type="button" role="tab" aria-selected={filter === item.id} className="dskm-seg" data-active={filter === item.id ? 'true' : 'false'} data-level={item.id} onClick={() => { if (filter === item.id) return; guardUnsaved(() => { setFilter(item.id); if (selected !== null) closeDetail() }) }}>
              <span>{item.label}</span>
              <span className="dskm-seg-count">{counts[item.id]}</span>
            </button>
          ))}
        </div>
        <div className="dskm-toolbar-right">
          <div className="dskm-search-wrap">
            <svg className="dskm-search-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="4.4" stroke="currentColor" strokeWidth="1.4" />
              <path d="m10.4 10.4 3.1 3.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <input className="dskm-search" type="search" value={query} placeholder={t('searchPlaceholder')} onChange={(e) => { const next = e.target.value; if (selected !== null && !rowMatchesQuery(selected, next)) guardUnsaved(() => { setQuery(next); closeDetail() }); else setQuery(next) }} aria-label={t('searchPlaceholder')} />
          </div>
          <button type="button" className="dskm-btn" onClick={() => { setNotice(null); load() }} disabled={state.status === 'loading'}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M13.2 8a5.2 5.2 0 1 1-1.5-3.7M13.2 2.8v2.9h-2.9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{t('refresh')}</span>
          </button>
        </div>
      </div>

      {filter === 'project' ? (
        <div className="dskm-ws-bar">
          <label className="dskm-ws-label" htmlFor="dskm-ws-select">{t('workspaceFilterLabel')}</label>
          <select id="dskm-ws-select" className="dskm-select" value={workspaceFilter} onChange={(e) => { const value = e.target.value; guardUnsaved(() => { setWorkspaceFilter(value); if (selected !== null) closeDetail() }) }} aria-label={t('workspaceFilterLabel')}>
            <option value="all">{t('allWorkspaces')} ({projectWorkspaces.length})</option>
            {projectWorkspaces.map((ws) => (
              <option key={ws.path} value={ws.path}>{ws.label} ({ws.count})</option>
            ))}
          </select>
        </div>
      ) : null}

      {notice ? (
        <div className={'dskm-notice ' + (notice.kind === 'ok' ? 'dskm-notice-ok' : 'dskm-notice-err')} role="status">
          <span>{notice.text}</span>
        </div>
      ) : null}

      {state.status === 'loading' && state.rows.length === 0 ? (
        <div className="dskm-status">{t('loading')}</div>
      ) : state.status === 'error' && state.rows.length === 0 ? (
        <div className="dskm-empty">
          <div>{t('loadFailed')}</div>
          <div style={{ marginTop: 10 }}><button type="button" className="dskm-btn" onClick={() => load()}>{t('retry')}</button></div>
        </div>
      ) : (
        <div className="dskm-body" data-detail={selected ? 'open' : 'closed'}>
          <div className="dskm-list" role="list">
            {visible.length === 0 ? (
              <div className="dskm-empty">
                <div>{state.rows.length === 0 ? t('empty') : filter === 'project' && workspaceFilter !== 'all' ? t('workspaceEmpty') : t('emptyFilter')}</div>
                {state.rows.length > 0 ? (
                  <div style={{ marginTop: 10 }}>
                    <button type="button" className="dskm-btn dskm-btn-sm" data-action="clear-filters" onClick={() => { setQuery(''); setFilter('all'); setWorkspaceFilter('all') }}>{t('clearFilters')}</button>
                  </div>
                ) : null}
              </div>
            ) : groups.map((group) => (
              <section key={group.key} className="dskm-level dskm-section" data-level={group.level} data-sub={filter === 'all' && group.level === 'project' ? 'true' : 'false'} role="group" aria-label={groupTitle(t, group.level)}>
                {filter !== 'project' ? (
                  <div className="dskm-section-head">
                    <div className="dskm-section-title-wrap">
                      <h4 className="dskm-section-title">{groupTitle(t, group.level)}</h4>
                      <span className="dskm-section-count">
                        {group.level === 'project' ? group.workspaces.length + ' ' + t('workspaceCount') + ' · ' : ''}{group.total} {t('countLabel')}{group.disabled > 0 ? ' · ' + group.disabled + ' ' + t('disabledCount') : ''}
                      </span>
                    </div>
                  </div>
                ) : null}
                {group.level === 'project' ? group.workspaces.map((ws) => renderWorkspaceGroup(ws, filter === 'all')) : group.rows.map(renderRow)}
              </section>
            ))}
          </div>

          {selected !== null ? (
            <aside className="dskm-detail" aria-label={t('detailTitle')}>
              {detail.status === 'loading' ? (
                <div className="dskm-status">{t('detailLoading')}</div>
              ) : detail.status === 'error' ? (
                <div className="dskm-empty">{t('detailFailed')}{detail.error ? ' ' + detail.error : ''}</div>
              ) : detailData === null ? (
                <div className="dskm-empty">{t('detailEmpty')}</div>
              ) : (
                <>
                  <div className="dskm-detail-head">
                    <div className="dskm-detail-title-wrap">
                      <div className="dskm-detail-titleline">
                        <h3 className="dskm-detail-name">{detailData.name}</h3>
                        <span className={'dskm-badge dskm-badge-' + detailData.level}>{levelLabel(t, detailData.level)}</span>
                        <span className={'dskm-badge ' + (detailData.enabled ? '' : 'dskm-badge-off')}>{detailData.enabled ? t('enabledTag') : t('disabledTag')}</span>
                        {detailData.readOnly ? <span className="dskm-badge">{t('readOnlyTag')}</span> : null}
                      </div>
                      {detailData.description ? <p className="dskm-detail-desc">{detailData.description}</p> : null}
                    </div>
                    <button type="button" className="dskm-icon-btn" aria-label={t('closeDetail')} title={t('closeDetail')} onClick={() => guardUnsaved(closeDetail)}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>

                  {pendingDiscard ? (
                    <div className="dskm-confirm" role="alertdialog" aria-label={t('discardTitle')}>
                      <div className="dskm-confirm-text">{t('discardBody')}</div>
                      <div className="dskm-confirm-actions">
                        <button type="button" className="dskm-btn dskm-btn-sm dskm-btn-danger" data-action="discard-changes" onClick={confirmDiscard}>{t('discardConfirm')}</button>
                        <button type="button" className="dskm-btn dskm-btn-sm" data-action="keep-editing" onClick={cancelDiscard} autoFocus>{t('discardCancel')}</button>
                      </div>
                    </div>
                  ) : null}

                  {!detailData.enabled ? <div className="dskm-notice"><span>{t('disabledBanner')}</span></div> : null}

                  <div className="dskm-meta">
                    <div className="dskm-meta-row">
                      <span className="dskm-meta-key">{t('providerLabel')}</span>
                      <span className="dskm-meta-val">{detailSourceText}</span>
                    </div>
                    {detailData.path ? (
                      <div className="dskm-meta-row">
                        <span className="dskm-meta-key">{t('pathLabel')}</span>
                        <span className="dskm-meta-val dskm-meta-mono" title={detailData.path}>{detailData.path}</span>
                      </div>
                    ) : null}
                    <div className="dskm-meta-row">
                      <span className="dskm-meta-key">{t('invocationLabel')}</span>
                      <span className="dskm-meta-val">{detailData.modelInvocable ? t('modelInvocable') : t('modelInvocableOff')} · {detailData.userInvocable ? t('userInvocable') : t('userInvocableOff')}</span>
                    </div>
                  </div>

                  <div className="dskm-actions">
                    <div className="dskm-actions-left">
                      {detailData.readOnly ? null : editing ? (
                        <>
                          <button type="button" className="dskm-btn dskm-btn-sm dskm-btn-primary" data-action="save" disabled={busy} onClick={doSave}>{busy ? t('saving') : t('save')}</button>
                          <button type="button" className="dskm-btn dskm-btn-sm" data-action="cancel" disabled={busy} onClick={cancelEdit}>{t('cancel')}</button>
                        </>
                      ) : (
                        <>
                          <button type="button" className="dskm-btn dskm-btn-sm" data-action="toggle" disabled={busy} onClick={doToggle}>{detailData.enabled ? t('disable') : t('enable')}</button>
                          <button type="button" className="dskm-btn dskm-btn-sm" data-action="edit" disabled={busy} onClick={startEdit}>{t('edit')}</button>
                          {!confirming ? <button type="button" className="dskm-btn dskm-btn-sm dskm-btn-danger" data-action="delete" disabled={busy} onClick={() => { setConfirming(true); setNotice(null) }}>{t('delete')}</button> : null}
                        </>
                      )}
                    </div>
                    <div className="dskm-viewtoggle" role="group" aria-label={t('viewModeLabel')}>
                      <button type="button" className="dskm-vtab" data-mode-tab="reading" data-active={viewMode === 'reading' ? 'true' : 'false'} aria-pressed={viewMode === 'reading'} onClick={() => setViewMode('reading')}>{t('modeReading')}</button>
                      <button type="button" className="dskm-vtab" data-mode-tab="markdown" data-active={viewMode === 'markdown' ? 'true' : 'false'} aria-pressed={viewMode === 'markdown'} onClick={() => setViewMode('markdown')}>{t('modeMarkdown')}</button>
                    </div>
                  </div>

                  {detailData.readOnly ? <p className="dskm-hint">{t('readOnlyHint')}</p> : null}
                  {editing ? <p className="dskm-hint">{viewMode === 'reading' ? t('previewHint') : t('rewriteHint')}</p> : null}

                  {confirming ? (
                    <div className="dskm-confirm" role="alertdialog" aria-label={t('confirmDelete')}>
                      <div className="dskm-confirm-text">{t('deleteConfirmHint')}「{selected.name}」</div>
                      <div className="dskm-confirm-actions">
                        <button type="button" className="dskm-btn dskm-btn-sm dskm-btn-danger" data-action="confirm-delete" disabled={busy} onClick={doDelete}>{busy ? t('actionBusy') : t('confirmDelete')}</button>
                        <button type="button" className="dskm-btn dskm-btn-sm" data-action="cancel-delete" disabled={busy} onClick={() => setConfirming(false)}>{t('cancel')}</button>
                      </div>
                    </div>
                  ) : null}

                  {viewMode === 'reading' ? (
                    <div className="dskm-reading" data-mode="reading">
                      {mdResult && mdResult.ok ? renderBlocks(mdResult.tokens, 'md') : <pre className="dskm-pre">{mdSource}</pre>}
                      {!mdSource.trim() ? <div className="dskm-empty">{t('detailEmpty')}</div> : null}
                    </div>
                  ) : editing ? (
                    <textarea className="dskm-editor" data-skill-editor="true" aria-label={t('edit') + ' ' + detailData.name} value={draft} spellCheck={false} autoFocus onChange={(e) => setDraft(e.target.value)} />
                  ) : (
                    <pre className="dskm-pre" data-mode="markdown">{detailData.content || t('detailEmpty')}</pre>
                  )}
                </>
              )}
            </aside>
          ) : null}
        </div>
      )}
    </div>
  )
}

const inject = ['slots', 'locale', 'remote']

/** 注册 locale、远程调用封装与「技能」标签，并在连接器登记后校正标签顺序。 */
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-skill-manager: locale')
  const t = ctx.locale.bind(NS)
  const mount = ctx.remote.$mount(CONTRIBUTION)
  const call = async (method, ...args) => {
    await mount
    const remote = ctx.get('remote.dshSkillManager')
    if (remote === undefined || remote === null) throw new Error('技能服务不可用')
    const result = await remote[method](...args)
    if (result && result.ok === false) throw new Error(result.error?.message ?? '操作失败')
    return result && result.ok === true ? result.value : result
  }
  const api = {
    list: () => call('list'),
    workspaces: () => call('workspaces'),
    detail: (name, level, root) => call('detail', name, level, root),
    setEnabled: (name, level, root, enabled) => call('setEnabled', name, level, root, enabled),
    update: (name, level, root, content) => call('update', name, level, root, content),
    delete: (name, level, root) => call('delete', name, level, root),
  }
  // 标签顺序约束：已安装 → 连接器 → 技能 → 发现。
  // 官方「连接器」「发现」都使用默认 order 0；首次加载时，同步的 slots/changed
  // 事件让我们在连接器登记后、发现登记前完成登记，靠稳定排序得到正确顺序。
  // HMR 重装时连接器与发现已提前登记，只能追加到末尾，
  // 因此再借 slots 运行时内部的 _core 调整已登记条目，让「技能」紧跟「连接器」、
  // 位于「发现」之前，并触发重新渲染。私有结构不可用时静默退回为首次加载时的顺序（刷新后恢复）。
  const ensureTabOrder = () => {
    try {
      const core = ctx.slots && ctx.slots._core
      if (!core || !core.records || typeof core.markDirty !== 'function') return
      const rec = core.records.get('plugins.tab')
      if (!rec || !Array.isArray(rec.entries)) return
      const entries = rec.entries
      const orderIds = ['connectors', PANEL_TAB_ID, 'discover']
      const found = orderIds.map((id) => entries.find((entry) => entry.options && entry.options.id === id)).filter(Boolean)
      const connectors = found.find((entry) => entry.options.id === 'connectors')
      const skills = found.find((entry) => entry.options.id === PANEL_TAB_ID)
      if (!connectors || !skills) return
      const desired = [connectors, skills, ...found.filter((entry) => entry.options.id === 'discover')]
      const present = entries.filter((entry) => desired.includes(entry))
      if (present.length === desired.length && present.every((entry, index) => entry === desired[index])) return
      const firstIndex = Math.min(...desired.map((entry) => entries.indexOf(entry)).filter((index) => index >= 0))
      const rest = entries.filter((entry) => !desired.includes(entry))
      rest.splice(firstIndex, 0, ...desired)
      rec.entries = rest
      core.markDirty('plugins.tab', rec)
    } catch {
      // 私有运行时结构不可用时忽略：不影响标签功能，刷新一次即可恢复顺序。
    }
  }
  let orderQueued = false
  const scheduleOrderFix = () => {
    if (orderQueued) return
    orderQueued = true
    queueMicrotask(() => {
      orderQueued = false
      ensureTabOrder()
    })
  }
  const registerTab = () => {
    const dispose = ctx.slots.inject('plugins.tab', () => ctx.slots.register({
      name: 'plugins.tab',
      id: PANEL_TAB_ID,
      order: 0,
      label: () => t('tab'),
      locale: NS,
    }, (props) => <SkillManagerTab {...props} t={t} api={api} />))
    // 注册完成后立即校正一次（覆盖重装 / 停用再启用的 HMR 场景）。
    scheduleOrderFix()
    return dispose
  }
  let registered = false
  const hasConnectors = () => ctx.slots.entries('plugins.tab').some((entry) => entry.options.id === 'connectors')
  const tryRegister = () => {
    if (registered || !hasConnectors()) return
    registered = true
    registerTab()
    scheduleOrderFix()
  }
  const offChange = ctx.on('slots/changed', (key) => {
    if (key !== 'plugins.tab') return
    tryRegister()
    scheduleOrderFix()
  })
  const timer = setTimeout(() => {
    if (registered) return
    registered = true
    registerTab()
    scheduleOrderFix()
  }, 1500)
  ctx.effect(() => () => {
    offChange?.()
    clearTimeout(timer)
  }, 'dsh-skill-manager: tab ordering wait')
  tryRegister()
  scheduleOrderFix()
}

export { NS, apply, inject }
