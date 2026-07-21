---
kind: external_dependency
name: Element Plus UI 组件库
slug: element-plus
category: external_dependency
category_hints:
    - vendor_identity
    - framework_behavior
scope:
    - '**'
---

### Element Plus
- 作为本项目唯一的前端 UI 框架，通过全局注册方式在 main.ts 中引入，配置中文语言包 zh-cn
- 使用 unplugin-vue-components + ElementPlusResolver 实现按需自动导入，样式通过 importStyle: 'sass' 引入 SCSS 变量覆盖
- 所有页面均基于 el-row/el-col 栅格系统和 el-card 卡片组件构建布局
- 图标通过 @element-plus/icons-vue 全量注册到 Vue 应用实例
- 注意：MVP 阶段为全量引入，生产环境应启用 tree-shaking