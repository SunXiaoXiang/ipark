# AGENTS.md — iPark 智慧园区管理平台

## 项目定位

Vue 3 + TypeScript + Vite 园区管理前端原型。使用 Element Plus 组件库、Pinia 状态管理、
Vue Router 路由、Three.js 3D 可视化、ECharts 图表。当前阶段以 mock 数据驱动，无后端 API。

## 命令速查

| 用途 | 命令 |
|------|------|
| 开发服务器 | `npm run dev` |
| 类型检查 | `npm run typecheck` |
| 生产构建 | `npm run build`（先 vue-tsc 再 vite build） |
| 预览构建产物 | `npm run preview` |
| 单测 | `npm run test` |
| Lint | `npm run lint` |
| 依赖安装 | `npm run setup`（即 `npm ci`） |

Node >= 22，包管理器 npm。

## 目录职责

### 业务视图 — `src/views/`

按业务域组织，每个子目录对应一个功能模块：

| 目录 | 业务域 | 主要页面 |
|------|--------|----------|
| `dashboard/` | 数据总览 | 首页仪表盘 |
| `space/` | 空间管理 | 空间列表、3D 可视化 |
| `asset/` | 资产管理 | 资产总览、房间列表、房间详情 |
| `lease/` | 租赁管理 | 租户、合同、账单 |
| `property/` | 物业管理 | 能耗、巡检、工单 |
| `investment/` | 招商引进 | 项目、线索、客户、中介、装修、结算、税务 |
| `service/` | 企业服务 | 服务目录、会议室、服务请求 |
| `access/` | 通行管理 | 访客、停车、门岗 |

### Mock 数据 — `src/mock/`

每个业务域一个 `.ts` 文件，导出该域的静态数据（列表、详情、统计）。
文件命名与 `src/views/` 业务域一一对应：`access.ts`、`asset.ts`、`dashboard.ts`、
`investment.ts`、`lease.ts`、`property.ts`、`service.ts`、`space.ts`。

### 其他目录

| 路径 | 说明 |
|------|------|
| `src/api/` | API 层占位，当前为空，后续对接后端时启用 |
| `src/stores/` | Pinia store 占位，当前为空，后续按需添加 |
| `src/router/` | Vue Router 路由配置 |
| `src/components/layout/` | 布局组件：AppLayout、Header、Sidebar |
| `src/components/three/` | Three.js 3D 场景组件 |
| `src/components/common/` | 通用 UI 组件 |
| `src/styles/` | 全局样式与 SCSS 变量 |
| `src/types/` | TypeScript 公共类型定义 |
| `src/utils/` | 工具函数 |
| `scripts/` | 构建辅助脚本 |
| `public/` | 静态资源（favicon、图标） |

## ⚠️ 生成物文件（禁止手动编辑）

以下文件由 Vite 插件自动生成，**不要手动修改**，改动会在下次 dev/build 时被覆盖：

- `src/auto-imports.d.ts` — 由 `unplugin-auto-import` 生成，声明 Vue/Router/Pinia 自动导入
- `src/components.d.ts` — 由 `unplugin-vue-components` 生成，声明 Element Plus 组件自动注册

如需调整自动导入范围，修改 `vite.config.ts` 中的插件配置。

## 高风险区域

### Three.js 3D 组件 — `src/components/three/ParkScene.vue`

- 使用 Three.js 直接操作 WebGL 上下文，改动需同时验证 3D 场景渲染正常
- 注意 `onMounted` 中的场景初始化与 `onBeforeUnmount` 中的资源释放必须配对
- 修改后在浏览器中打开空间可视化页面确认无白屏/报错

### Mock 数据全量导入

- `src/mock/*.ts` 文件在视图中可能被整体导入，大数据量改动注意构建体积与加载性能
- 新增 mock 文件需同步在对应 view 中引用，否则数据不会生效

### SCSS 全局变量注入

- `vite.config.ts` 通过 `additionalData` 将 `src/styles/variables.scss` 注入所有 SCSS 文件
- 修改 `variables.scss` 中的变量名会影响全局样式，需全站回归

## 协作规范

- **禁止直推 main 分支**。所有变更必须通过 Pull Request 合入。
- main 分支已启用分支保护，CI 四项校验（typecheck / lint / test / build）为必需检查，全部通过后方可合并。
- PR 提交前请在本地依次运行 `npm run typecheck`、`npm run lint`、`npm run test`、`npm run build`，确保 CI 绿灯。

## 改动后校验路径

1. `npm run typecheck` — 确保类型检查通过
2. `npm run lint` — 确保代码风格与质量规则通过
3. `npm run test` — 确保单元测试全部通过
4. `npm run dev` — 启动开发服务器，浏览受影响页面
5. 若修改了 Three.js 相关代码 → 打开空间可视化页面验证 3D 渲染
6. 若修改了 mock 数据 → 确认对应业务页面数据展示正确
7. `npm run build` — 确认生产构建无报错
