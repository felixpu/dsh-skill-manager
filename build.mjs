#!/usr/bin/env node
/**
 * 构建脚本：
 *  - 宿主 host/index.js 用 esbuild 打包（内联 zod / yaml，运行时只需 Node 内置模块，
 *    避免本地 link 安装时无法从真实路径解析 profile node_modules 的问题）
 *  - 客户端 client/src/index.jsx 打包为 CJS，再包进 __ModuleLoader__.load
 *
 * esbuild 优先取 ESBUILD_BIN / 本地 node_modules/.bin/esbuild / 开发机固定路径。
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)))
const PKG = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))

function findEsbuild() {
  const candidates = [
    process.env.ESBUILD_BIN,
    join(root, 'node_modules', '.bin', 'esbuild'),
    '/Users/felix/git/resume-convert-desk/node_modules/.bin/esbuild',
  ].filter(Boolean)
  for (const bin of candidates) {
    if (existsSync(bin)) return bin
  }
  throw new Error('找不到 esbuild，可设置 ESBUILD_BIN 或先 npm install')
}

function dshNodeModules() {
  const dir = process.env.DSH_INSTALL_DIR || '/Users/felix/.nvm/versions/node/v24.24.0/lib/node_modules/@deepseek-ai/dsh'
  return join(dir, 'node_modules')
}

function run(args, env) {
  execFileSync(findEsbuild(), args, { stdio: 'inherit', env: { ...process.env, ...env } })
}

mkdirSync(join(root, 'lib'), { recursive: true })
mkdirSync(join(root, 'client'), { recursive: true })

// 宿主：ESM，打包 zod / yaml
const hostBanner = [
  "import { createRequire as __dskmCreateRequire } from 'node:module';",
  "import { fileURLToPath as __dskmFileURLToPath } from 'node:url';",
  "import { dirname as __dskmDirname } from 'node:path';",
  'const require = __dskmCreateRequire(import.meta.url);',
  'const __filename = __dskmFileURLToPath(import.meta.url);',
  'const __dirname = __dskmDirname(__filename);',
].join(' ')
run([
  join(root, 'host', 'index.js'),
  '--bundle',
  '--format=esm',
  '--platform=node',
  '--target=node20',
  '--banner:js=' + hostBanner,
  '--log-level=warning',
  '--outfile=' + join(root, 'lib', 'index.js'),
], { NODE_PATH: dshNodeModules() })

// 客户端：打包为 CJS，再包进 __ModuleLoader__.load
const work = mkdtempSync(join(tmpdir(), 'dskm-build-'))
try {
  const out = join(work, 'bundle.cjs')
  run([
    join(root, 'client', 'src', 'index.jsx'),
    '--bundle',
    '--format=cjs',
    '--platform=browser',
    '--jsx=automatic',
    '--external:react',
    '--external:react/jsx-runtime',
    '--log-level=warning',
    '--outfile=' + out,
  ], { NODE_PATH: [join(root, 'node_modules'), dshNodeModules(), '/Users/felix/git/resume-convert-desk/node_modules'].join(':') })
  const cjs = readFileSync(out, 'utf8')
  const wrapped = [
    '/* 由 build.mjs 生成；源文件 client/src/index.jsx */',
    'window.__ModuleLoader__.load({',
    '  id: ' + JSON.stringify(PKG.name) + ',',
    '  factory: (require) => {',
    '    const module = { exports: {} };',
    '    const exports = module.exports;',
    cjs,
    '    return module.exports;',
    '  },',
    '});',
    '',
  ].join('\n')
  writeFileSync(join(root, 'client', 'client.js'), wrapped, 'utf8')
  console.log('built lib/index.js and client/client.js')
} finally {
  rmSync(work, { recursive: true, force: true })
}
