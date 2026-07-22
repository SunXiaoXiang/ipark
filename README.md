# iPark — 智慧园区管理平台

Vue 3 + TypeScript + Vite 前端原型，面向产业园区的一站式管理系统。  
当前阶段以 mock 数据驱动，无后端 API。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3 (`<script setup>`) |
| 语言 | TypeScript |
| 构建 | Vite |
| UI 组件库 | Element Plus |
| 状态管理 | Pinia |
| 路由 | Vue Router |
| 3D 可视化 | Three.js |
| 图表 | ECharts |
| 样式 | SCSS |
| 单测 | Vitest |

## 快速开始

```bash
# 环境要求：Node >= 22
npm run setup    # 安装依赖（npm ci）
npm run dev      # 启动开发服务器
```

## 命令速查

| 用途 | 命令 |
|------|------|
| 开发服务器 | `npm run dev` |
| 类型检查 | `npm run typecheck` |
| 生产构建 | `npm run build` |
| 预览构建产物 | `npm run preview` |
| 单元测试 | `npm run test` |
| Lint | `npm run lint` |
| 依赖安装 | `npm run setup` |

## 目录结构

```
src/
├── views/          # 业务视图（按业务域组织）
│   ├── dashboard/  #   数据总览 — 首页仪表盘
│   ├── space/      #   空间管理 — 空间列表、3D 可视化
│   ├── asset/      #   资产管理 — 资产总览、房间列表/详情
│   ├── lease/      #   租赁管理 — 租户、合同、账单
│   ├── property/   #   物业管理 — 能耗、巡检、工单
│   ├── investment/ #   招商引进 — 项目、线索、客户、中介、装修、结算、税务
│   ├── service/    #   企业服务 — 服务目录、会议室、服务请求
│   └── access/     #   通行管理 — 访客、停车、门岗
├── mock/           # Mock 静态数据（与 views 业务域一一对应）
├── components/     # 公共组件（layout / three / common）
├── router/         # Vue Router 路由配置
├── stores/         # Pinia store（占位）
├── api/            # API 层（占位，后续对接后端）
├── styles/         # 全局样式与 SCSS 变量
├── types/          # TypeScript 公共类型
└── utils/          # 工具函数
```

## 更多信息

完整的项目上下文（高风险区域、生成物文件说明、改动校验路径等）请参阅 [AGENTS.md](./AGENTS.md)。
