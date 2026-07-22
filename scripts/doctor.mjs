#!/usr/bin/env node
/**
 * doctor.mjs - 项目环境健康检查脚本
 * 检查 Node 版本、依赖安装状态、dev server 可启动性
 */

import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';
import http from 'http';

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

// ─── 3. Dev Server 真实启动校验 ────────────────────────────────────────────────
console.log(`\n${BOLD}[3/3] Dev Server 启动校验${RESET}`);

const DEV_PORT = 5173;
const DEV_TIMEOUT_MS = 30_000; // 30 秒超时
const POLL_INTERVAL_MS = 500;

/**
 * 向指定端口发起 HTTP GET，返回是否收到 200
 */
function probePort(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}/`, { timeout: 2000 }, (res) => {
      res.resume(); // 消费 response data
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => { req.destroy(); resolve(false); });
  });
}

/**
 * 等待端口就绪，超时返回 false
 */
async function waitForPort(port, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await probePort(port)) return true;
    await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
  }
  return false;
}

/**
 * 清理子进程：先 SIGTERM，等 3 秒仍未退出则 SIGKILL
 */
function cleanupProcess(child) {
  if (!child || child.exitCode !== null || child.killed) return;
  return new Promise((done) => {
    const killTimer = setTimeout(() => {
      try { child.kill('SIGKILL'); } catch { /* noop */ }
      done();
    }, 3000);
    child.once('exit', () => { clearTimeout(killTimer); done(); });
    try { child.kill('SIGTERM'); } catch { clearTimeout(killTimer); done(); }
  });
}

async function checkDevServer() {
  // 启动 vite dev server（后台，不继承 stdio 以避免干扰输出）
  const viteBin = resolve(ROOT, 'node_modules', '.bin', 'vite');
  const child = spawn(
    process.execPath,
    [viteBin, '--port', String(DEV_PORT), '--strictPort'],
    {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, NODE_ENV: 'development' },
    }
  );

  let stderrBuf = '';
  let stdoutBuf = '';
  child.stderr?.on('data', (d) => { stderrBuf += d.toString(); });
  child.stdout?.on('data', (d) => { stdoutBuf += d.toString(); });

  try {
    const ready = await waitForPort(DEV_PORT, DEV_TIMEOUT_MS);

    if (ready) {
      ok(`Dev Server 在 localhost:${DEV_PORT} 正常响应 HTTP 200`);
    } else {
      // 超时：打印 vite stderr 帮助定位问题
      fail(`Dev Server 在 ${DEV_TIMEOUT_MS / 1000}s 内未就绪 (localhost:${DEV_PORT})`);
      const errMsg = (stderrBuf || stdoutBuf).trim();
      if (errMsg) {
        console.log(`\n  ${RED}── vite stderr ──${RESET}`);
        errMsg.split('\n').forEach((line) => console.log(`  ${RED}${line}${RESET}`));
        console.log(`  ${RED}── end ──${RESET}\n`);
      } else {
        console.log(`  ${YELLOW}（vite 未产生 stderr 输出）${RESET}`);
      }
    }
  } finally {
    await cleanupProcess(child);
  }
}

await checkDevServer();

// ─── 汇总 ────────────────────────────────────────────────────────────────────
console.log(`\n${'─'.repeat(40)}`);
if (failed === 0) {
  console.log(`${GREEN}${BOLD}✓ 全部通过 (${passed} 项检查)${RESET}\n`);
  process.exit(0);
} else {
  console.log(`${RED}${BOLD}✗ 发现 ${failed} 个问题${RESET}，${passed} 项通过\n`);
  process.exit(1);
}
