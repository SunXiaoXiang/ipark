---
kind: external_dependency
name: ECharts 数据可视化图表库
slug: echarts
category: external_dependency
category_hints:
    - vendor_identity
    - sdk_real_api
scope:
    - '**'
---

### ECharts
- 用于园区管理平台的各类数据可视化展示，包括入驻率趋势、收入构成饼图、工单统计柱状图等
- 采用手动初始化模式：在 onMounted 生命周期中创建实例，onUnmounted 中销毁实例并移除 resize 监听器
- 颜色主题与项目设计系统保持一致，使用统一的色板变量