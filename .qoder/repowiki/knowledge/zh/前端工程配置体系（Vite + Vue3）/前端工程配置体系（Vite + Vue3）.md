---
kind: configuration_system
name: 前端工程配置体系（Vite + Vue3）
category: configuration_system
scope:
    - '**'
source_files:
    - vite.config.ts
    - src/main.ts
    - src/styles/variables.scss
---

本仓库为基于 Vite + Vue3 + Element Plus 的前端单仓项目，**未实现独立的应用级运行时配置系统**。所有与“配置”相关的信息均通过构建期工具链和框架约定注入，不存在 `config/` 目录、`.env` 文件、YAML/TOML 配置文件或统一的配置加载模块。具体体现在：

1. **构建期配置集中管理**：`vite.config.ts` 是唯一的构建配置入口，集中定义插件（`@vitejs/plugin-vue`、`unplugin-auto-import`、`unplugin-vue-components`）、路径别名（`@ → src`）、SCSS 全局变量注入等。
2. **应用初始化配置内联于入口**：`src/main.ts` 直接调用 `app.use(ElementPlus, { locale: zhCn })` 完成 UI 库语言与插件注册，无外部化配置。
3. **样式变量通过 SCSS 注入**：`variables.scss` 作为全局主题变量源，由 Vite 的 `preprocessorOptions.scss.additionalData` 自动注入到每个 `.scss` 文件，无需在组件中显式 import。
4. **路由与布局配置分散在各模块**：`src/router/index.ts` 维护静态路由表，`src/components/layout/AppLayout.vue` 承载侧边栏/顶栏结构，均为源码级常量，非运行时可配置。
5. **Mock 数据本地化**：`src/mock/*.ts` 提供各业务域假数据，无后端 API 地址或环境切换机制。
6. **无环境变量支持**：代码中未出现 `import.meta.env`、`process.env` 或 `.env*` 文件，说明当前开发/生产环境差异仅通过 Vite 构建命令区分，无运行时配置项。

**开发者应遵循的规则**：
- 新增构建期选项一律修改 `vite.config.ts`；
- 全局样式变量统一写入 `src/styles/variables.scss`；
- 如需引入新的第三方库配置，直接在 `src/main.ts` 中 `app.use()` 注册；
- 暂不引入运行时配置中心或环境变量，保持轻量前端定位。