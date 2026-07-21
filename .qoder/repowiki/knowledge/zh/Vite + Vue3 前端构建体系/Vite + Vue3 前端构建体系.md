---
kind: build_system
name: Vite + Vue3 前端构建体系
category: build_system
scope:
    - '**'
source_files:
    - package.json
    - vite.config.ts
    - tsconfig.json
    - tsconfig.app.json
    - tsconfig.node.json
---

本仓库是一个基于 Vite + Vue3 + TypeScript 的前端工程，构建与打包完全由 Vite 驱动，未引入 Makefile、Dockerfile、CI 流水线或自定义发布脚本等外部构建系统。核心构建逻辑集中在 package.json 的 npm scripts 与 vite.config.ts 中。

1. 构建工具链
- 使用 vite 作为开发服务器与打包器（dev / build / preview）。
- 通过 vue-tsc -b 执行多项目类型检查后再调用 vite build，确保 TS 编译与产物生成解耦。
- 依赖 @vitejs/plugin-vue 提供 .vue 单文件组件支持。

2. 插件与自动化
- unplugin-auto-import：自动导入 vue、vue-router、pinia API，并生成 src/auto-imports.d.ts。
- unplugin-vue-components + ElementPlusResolver：按需注册 Element Plus 组件与样式（SASS），生成 src/components.d.ts。
- 路径别名 @ → src/，并通过 SCSS additionalData 全局注入 @styles/variables。

3. TypeScript 配置
- 采用多 tsconfig 策略：tsconfig.json（根）、tsconfig.app.json（应用代码）、tsconfig.node.json（Node/Vite 配置），配合 vue-tsc -b 进行增量类型检查。

4. 缺失的外部构建能力
- 仓库中不存在 Makefile、Dockerfile、.github/workflows、build*.sh、release*.sh 等文件，也没有任何 CI/CD 或容器化配置。
- 版本管理停留在 0.0.0，无语义化版本发布流程。

5. 开发者约定
- 新增页面/组件无需额外构建配置，直接放入 src/views 或 src/components 即可被 Vite 热更新识别。
- 使用 Element Plus 组件时无需手动 import，按约定直接使用即可触发自动注册。
- 全局 SCSS 变量在 src/styles/variables.scss 中维护，所有 SASS 文件可直接使用，无需显式 @use。