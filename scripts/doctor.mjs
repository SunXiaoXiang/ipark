#!/usr/bin/env node
/**
 * doctor.mjs - 项目环境健康检查脚本
 * 检查 Node 版本、依赖安装状态、dev server 可启动性
 */

import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const YELLOW = '\x1b[33m';
const RESET = '\x1b[0m';
const BOLD = '\x1b[1m';

let passed = 0;
let failed = 0;

function ok(msg) {
  console.log(`  ${GREEN}✓${RESET} ${msg}`);
  passed++;
}

function fail(msg) {
  console.log(`  ${RED}✗${RESET} ${msg}`);
  failed++;
}

function warn(msg) {
  console.log(`  ${YELLOW}⚠${RESET} ${msg}`);
}

// ─── 1. Node 版本检查 ────────────────────────────────────────────────────────
console.log(`\n${BOLD}[1/3] Node 版本${RESET}`);

function getRequiredNodeVersion() {
  // 优先读 .nvmrc
  const nvmrcPath = resolve(ROOT, '.nvmrc');
  if (existsSync(nvmrcPath)) {
    const v = readFileSync(nvmrcPath, 'utf8').trim();
    return v;
  }
  // 回退到 engines.node
  const pkgPath = resolve(ROOT, 'package.json');
  if (existsSync(pkgPath)) {
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
    return pkg.engines?.node || null;
  }
  return null;
}

const required = getRequiredNodeVersion();
const currentVersion = process.version.replace(/^v/, '');
const currentMajor = parseInt(currentVersion.split('.')[0], 10);

if (!required) {
  warn('未找到 .nvmrc 或 engines.node 配置，跳过版本检查');
} else {
  // .nvmrc 格式可能是 "22" 或 "22.23.1" 或 ">=22"
  const requiredClean = required.replace(/[^0-9.]/g, '');
  const requiredMajor = parseInt(requiredClean.split('.')[0], 10);

  if (required.includes('>=') || required.includes('>')) {
    // 范围匹配
    if (currentMajor >= requiredMajor) {
      ok(`Node ${currentVersion} 满足要求 ${required}`);
    } else {
      fail(`当前 Node ${currentVersion}，要求 ${required}`);
    }
  } else {
    // 精确 major 匹配
    if (currentMajor === requiredMajor) {
      ok(`Node v${currentVersion}（major: ${requiredMajor}）匹配 .nvmrc`);
    } else {
      fail(`当前 Node major=${currentMajor}，.nvmrc 要求 major=${requiredMajor}`);
    }
  }
}

// ─── 2. 依赖安装检查 ─────────────────────────────────────────────────────────
console.log(`\n${BOLD}[2/3] 依赖安装${RESET}`);

const nodeModulesPath = resolve(ROOT, 'node_modules');
const lockFilePath = resolve(ROOT, 'package-lock.json');

if (!existsSync(lockFilePath)) {
  fail('缺少 package-lock.json，请先运行 npm install');
} else {
  ok('package-lock.json 存在');
}

if (!existsSync(nodeModulesPath)) {
  fail('node_modules 目录不存在，请运行 npm run setup');
} else {
  // 检查关键依赖
  const pkg = JSON.parse(readFileSync(resolve(ROOT, 'package.json'), 'utf8'));
  const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
  const missing = [];

  for (const dep of Object.keys(allDeps)) {
    const depPath = resolve(nodeModulesPath, dep);
    if (!existsSync(depPath)) {
      missing.push(dep);
    }
  }

  if (missing.length > 0) {
    fail(`缺少依赖: ${missing.slice(0, 5).join(', ')}${missing.length > 5 ? ` 等 ${missing.length} 个` : ''}`);
    warn('运行 npm run setup 重新安装');
  } else {
    ok(`所有 ${Object.keys(allDeps).length} 个依赖已安装`);
  }
}

// ─── 3. Dev Server 可启动检查 ────────────────────────────────────────────────
console.log(`\n${BOLD}[3/3] Dev Server 可启动性${RESET}`);

// 检查 vite 是否可用
try {
  execSync('npx vite --version', { cwd: ROOT, stdio: 'pipe' });
  ok('vite CLI 可执行');
} catch {
  fail('vite CLI 不可执行，请运行 npm run setup');
}

// 检查入口文件
const entryFile = resolve(ROOT, 'index.html');
if (existsSync(entryFile)) {
  ok('index.html 入口文件存在');
} else {
  fail('缺少 index.html 入口文件');
}

// 检查 main.ts
const mainTs = resolve(ROOT, 'src', 'main.ts');
if (existsSync(mainTs)) {
  ok('src/main.ts 存在');
} else {
  fail('缺少 src/main.ts');
}

// ─── 汇总 ────────────────────────────────────────────────────────────────────
console.log(`\n${'─'.repeat(40)}`);
if (failed === 0) {
  console.log(`${GREEN}${BOLD}✓ 全部通过 (${passed} 项检查)${RESET}\n`);
  process.exit(0);
} else {
  console.log(`${RED}${BOLD}✗ 发现 ${failed} 个问题${RESET}，${passed} 项通过\n`);
  process.exit(1);
}
