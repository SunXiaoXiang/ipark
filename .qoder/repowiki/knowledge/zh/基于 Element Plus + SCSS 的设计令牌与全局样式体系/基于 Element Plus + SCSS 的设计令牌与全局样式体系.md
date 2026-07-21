---
kind: frontend_style
name: 基于 Element Plus + SCSS 的设计令牌与全局样式体系
category: frontend_style
scope:
    - '**'
source_files:
    - src/styles/variables.scss
    - src/styles/index.scss
    - src/main.ts
    - vite.config.ts
---

本仓库的前端样式体系以 Element Plus 作为 UI 组件库，配合 SCSS 变量实现设计令牌（Design Tokens）管理，并通过 Vite 的 CSS 预处理器选项将变量全局注入到所有 .vue 单文件组件中。整体风格为简洁的后台管理系统视觉语言，主色调采用蓝色系，卡片化布局、统一圆角与阴影构成一致的页面骨架。

### 1. 使用的系统与工具
- UI 框架: Element Plus 2.x（中文本地化 zh-cn），图标通过 @element-plus/icons-vue 全量注册。
- 样式预处理: Sass/SCSS（依赖 sass 包）。
- 构建集成: Vite + unplugin-auto-import + unplugin-vue-components，通过 ElementPlusResolver({ importStyle: 'sass' }) 按需引入 Element Plus 的 SCSS 样式，避免打包完整 CSS。
- CSS 变量注入: 在 vite.config.ts 中通过 css.preprocessorOptions.scss.additionalData 自动向每个组件注入 @use "@/styles/variables" as *;，无需在每个文件中手动 import。

### 2. 核心样式文件与职责
- src/styles/variables.scss：集中定义全部设计令牌，包括颜色（primary/success/warning/danger/info）、背景色、侧边栏/顶栏尺寸、圆角、间距阶梯、字体族与字号、阴影、文本色、边框色等。
- src/styles/index.scss：应用级全局样式入口，包含 reset、全局字体/颜色/背景、滚动条美化、通用工具类（.page-container、.page-header、.card、.stat-card）、Element Plus 主题覆盖（.el-card、.el-table 等）以及页面切换淡入淡出过渡。
- src/main.ts：应用启动时一次性导入 element-plus/dist/index.css 并注册所有图标，同时引入 ./styles/index.scss 使全局样式生效。
- vite.config.ts：配置 Element Plus 按需解析（Sass 模式）、别名 @ → src、以及 SCSS 全局变量注入。

### 3. 架构与约定
- 设计令牌优先：所有颜色、字号、间距、圆角、阴影均从 variables.scss 中的 $var 变量取值，禁止在业务组件中硬编码具体数值。
- 全局工具类复用：页面容器、卡片、统计卡片等通用结构通过 .page-container、.card、.stat-card 等 class 组合使用，减少重复样式。
- Element Plus 主题定制：通过覆盖 .el-* 选择器及 CSS 自定义属性（如 --el-table-border-color、--el-table-header-bg-color）统一组件外观，保持与项目设计令牌一致。
- 响应式策略：当前未引入媒体查询或移动端适配逻辑，布局主要依赖固定宽度侧边栏（$sidebar-width: 220px / collapsed 64px）和百分比/弹性布局，属于桌面端后台管理风格。
- 动画：仅定义了基础的 .fade-enter-active / .fade-leave-active 过渡，用于路由切换淡入淡出效果。

### 4. 开发者应遵循的规则
1. 新增设计令牌：任何新的颜色、字号、间距、圆角、阴影都应先写入 src/styles/variables.scss，再在组件中使用对应的 $var 引用。
2. 不要直接写死样式值：避免在 <style> 块内出现裸色值（如 #2563eb、8px），一律替换为变量名。
3. 复用全局工具类：页面外层容器用 .page-container，区块标题用 .page-header，内容卡片用 .card，数据展示卡片用 .stat-card。
4. 覆盖 Element Plus 样式时：优先通过 CSS 自定义属性（如 --el-table-*）进行主题化；若必须覆盖选择器，请在 index.scss 中统一管理，不要在单个 .vue 文件中散落覆盖。
5. 按需引入组件样式：保持 vite.config.ts 中 ElementPlusResolver({ importStyle: 'sass' }) 的配置不变，确保只打包用到的组件样式。
6. 新增全局样式：统一放入 src/styles/index.scss，按 reset → 全局 → 工具类 → 组件覆盖 → 动画的顺序组织。