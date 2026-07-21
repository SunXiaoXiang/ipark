---
kind: dependency_management
name: npm 依赖管理与 Vite 插件集成
category: dependency_management
scope:
    - '**'
source_files:
    - package.json
    - package-lock.json
    - vite.config.ts
---

本仓库采用 npm 作为包管理器，通过 `package.json` 声明运行时与开发期依赖，配合 `package-lock.json`（lockfileVersion: 3）锁定精确版本，确保构建可复现。核心依赖分为两类：
- 运行时依赖：Vue 3、Element Plus 及其图标库、ECharts、Pinia、vue-router、Sass。
- 开发时依赖：Vite、TypeScript、vue-tsc、@vitejs/plugin-vue、unplugin-auto-import、unplugin-vue-components。

在 `vite.config.ts` 中通过 `unplugin-auto-import` 与 `unplugin-vue-components` 的 ElementPlusResolver 实现 Vue/Element Plus API 与组件的自动导入，减少手动 import 样板代码；同时配置 `@` 路径别名指向 `src`，并通过 SCSS `additionalData` 全局注入 `@styles/variables` 变量文件，使样式变量在所有 SFC 中可用。

项目未使用私有 npm 源、镜像或 `.npmrc` 覆盖，也未进行 vendor 化或 monorepo 工作区管理，属于单仓单应用的标准 npm 模式。更新依赖时建议直接修改 `package.json` 中的版本号范围并重新生成 `package-lock.json`，以保持锁文件与源码一致。