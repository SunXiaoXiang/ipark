<template>
  <div class="page-container dashboard">
    <!-- Stats Cards -->
    <el-row
      :gutter="16"
      class="stats-row"
    >
      <el-col
        v-for="stat in statCards"
        :key="stat.label"
        :span="6"
      >
        <div class="stat-card">
          <div
            class="stat-icon"
            :style="{ backgroundColor: stat.bgColor }"
          >
            <el-icon :color="stat.color">
              <component :is="stat.icon" />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ stat.value }}
            </div>
            <div class="stat-label">
              {{ stat.label }}
            </div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- Charts Row -->
    <el-row
      :gutter="16"
      class="charts-row"
    >
      <el-col :span="12">
        <el-card>
          <template #header>
            <span class="card-title">入驻率趋势</span>
          </template>
          <div
            ref="trendChartRef"
            class="chart-container"
          />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>
            <span class="card-title">收入构成</span>
          </template>
          <div
            ref="pieChartRef"
            class="chart-container"
          />
        </el-card>
      </el-col>
    </el-row>

    <!-- Bottom Row -->
    <el-row
      :gutter="16"
      class="bottom-row"
    >
      <el-col :span="8">
        <el-card>
          <template #header>
            <span class="card-title">工单统计</span>
          </template>
          <div
            ref="barChartRef"
            class="chart-container-sm"
          />
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card>
          <template #header>
            <span class="card-title">待办事项</span>
          </template>
          <div class="todo-list">
            <div
              v-for="item in todos"
              :key="item.id"
              class="todo-item"
            >
              <el-tag
                :type="getPriorityType(item.priority)"
                size="small"
                effect="light"
              >
                {{ item.type }}
              </el-tag>
              <span class="todo-title">{{ item.title }}</span>
              <span class="todo-time">{{ item.time }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card>
          <template #header>
            <span class="card-title">最新公告</span>
          </template>
          <div class="announcement-list">
            <div
              v-for="item in announcementList"
              :key="item.id"
              class="announcement-item"
            >
              <el-tag
                size="small"
                :type="item.tag === '重要' ? 'danger' : 'info'"
                effect="plain"
              >
                {{ item.tag }}
              </el-tag>
              <span class="announcement-title">{{ item.title }}</span>
              <span class="announcement-date">{{ item.date }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import {
  dashboardStats,
  occupancyTrend,
  revenueComposition,
  workorderStats,
  todoList,
  announcements,
} from '@/mock/dashboard'
import type { TagType } from '@/types/common'

const trendChartRef = ref<HTMLElement>()
const pieChartRef = ref<HTMLElement>()
const barChartRef = ref<HTMLElement>()

let trendChart: echarts.ECharts | null = null
let pieChart: echarts.ECharts | null = null
let barChart: echarts.ECharts | null = null

const todos = todoList
const announcementList = announcements

const statCards = [
  {
    label: '园区入驻率',
    value: `${dashboardStats.occupancyRate}%`,
    icon: 'TrendCharts',
    color: '#2563eb',
    bgColor: '#eff6ff',
  },
  {
    label: '本月租金收入',
    value: `¥${(dashboardStats.monthlyRevenue / 10000).toFixed(1)}万`,
    icon: 'Money',
    color: '#10b981',
    bgColor: '#ecfdf5',
  },
  {
    label: '待处理工单',
    value: dashboardStats.pendingWorkorders,
    icon: 'Tickets',
    color: '#f59e0b',
    bgColor: '#fffbeb',
  },
  {
    label: '今日访客',
    value: dashboardStats.todayVisitors,
    icon: 'User',
    color: '#8b5cf6',
    bgColor: '#f5f3ff',
  },
]

function getPriorityType(priority: string): TagType {
  const map: Record<string, TagType> = { high: 'danger', medium: 'warning', low: 'info' }
  return map[priority] || 'info'
}

function initCharts() {
  // Trend chart
  if (trendChartRef.value) {
    trendChart = echarts.init(trendChartRef.value)
    trendChart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: occupancyTrend.map((i) => i.month),
        axisLine: { lineStyle: { color: '#e5e7eb' } },
        axisLabel: { color: '#6b7280' },
      },
      yAxis: {
        type: 'value',
        min: 75,
        max: 95,
        axisLabel: { formatter: '{value}%', color: '#6b7280' },
        splitLine: { lineStyle: { color: '#f3f4f6' } },
      },
      series: [
        {
          data: occupancyTrend.map((i) => i.rate),
          type: 'line',
          smooth: true,
          areaStyle: { color: 'rgba(37, 99, 235, 0.08)' },
          lineStyle: { color: '#2563eb', width: 2 },
          itemStyle: { color: '#2563eb' },
        },
      ],
    })
  }

  // Pie chart
  if (pieChartRef.value) {
    pieChart = echarts.init(pieChartRef.value)
    pieChart.setOption({
      tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)' },
      legend: { bottom: '5%', left: 'center' },
      series: [
        {
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
          label: { show: false },
          emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
          data: revenueComposition,
          color: ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6', '#6b7280'],
        },
      ],
    })
  }

  // Bar chart
  if (barChartRef.value) {
    barChart = echarts.init(barChartRef.value)
    barChart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: workorderStats.map((i) => i.type),
        axisLine: { lineStyle: { color: '#e5e7eb' } },
        axisLabel: { color: '#6b7280' },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: '#6b7280' },
        splitLine: { lineStyle: { color: '#f3f4f6' } },
      },
      series: [
        {
          data: workorderStats.map((i) => i.count),
          type: 'bar',
          barWidth: '50%',
          itemStyle: { color: '#2563eb', borderRadius: [4, 4, 0, 0] },
        },
      ],
    })
  }
}

function handleResize() {
  trendChart?.resize()
  pieChart?.resize()
  barChart?.resize()
}

onMounted(() => {
  initCharts()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  trendChart?.dispose()
  pieChart?.dispose()
  barChart?.dispose()
})
</script>

<style lang="scss" scoped>
.dashboard {
  .stats-row {
    margin-bottom: $spacing-md;
  }

  .charts-row {
    margin-bottom: $spacing-md;
  }

  .chart-container {
    height: 280px;
  }

  .chart-container-sm {
    height: 220px;
  }

  .card-title {
    font-size: $font-size-lg;
    font-weight: 600;
  }

  .todo-list,
  .announcement-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .todo-item,
  .announcement-item {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    padding: 8px 0;
    border-bottom: 1px solid $border-light;

    &:last-child {
      border-bottom: none;
    }
  }

  .todo-title,
  .announcement-title {
    flex: 1;
    font-size: $font-size-base;
    color: $text-primary;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .todo-time,
  .announcement-date {
    font-size: $font-size-sm;
    color: $text-secondary;
    flex-shrink: 0;
  }
}
</style>
