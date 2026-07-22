<template>
  <div class="page-container">
    <div class="page-header">
      <h2>能耗管理</h2>
      <p>园区水电气能耗统计</p>
    </div>

    <!-- Summary Cards -->
    <el-row
      :gutter="16"
      class="stats-row"
    >
      <el-col :span="8">
        <div class="stat-card">
          <div
            class="stat-icon"
            style="background-color: #fffbeb"
          >
            <el-icon color="#f59e0b">
              <Lightning />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ energyData.summary.electricityTotal.toLocaleString() }} kWh
            </div>
            <div class="stat-label">
              本月用电 · 费用 ¥{{ energyData.summary.electricityCost.toLocaleString() }}
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="stat-card">
          <div
            class="stat-icon"
            style="background-color: #eff6ff"
          >
            <el-icon color="#2563eb">
              <ColdDrink />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ energyData.summary.waterTotal.toLocaleString() }} m³
            </div>
            <div class="stat-label">
              本月用水 · 费用 ¥{{ energyData.summary.waterCost.toLocaleString() }}
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="stat-card">
          <div
            class="stat-icon"
            style="background-color: #fef2f2"
          >
            <el-icon color="#ef4444">
              <Sunrise />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ energyData.summary.gasTotal.toLocaleString() }} m³
            </div>
            <div class="stat-label">
              本月用气 · 费用 ¥{{ energyData.summary.gasCost.toLocaleString() }}
            </div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- Charts -->
    <el-row :gutter="16">
      <el-col :span="24">
        <el-card>
          <template #header>
            <span class="card-title">月度能耗趋势</span>
          </template>
          <div
            ref="chartRef"
            class="chart-container"
          />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { Lightning, ColdDrink, Sunrise } from '@element-plus/icons-vue'
import { energyData } from '@/mock/property'

const chartRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  const months = energyData.electricity.map((i) => i.month)
  chart.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['用电 (kWh)', '用水 (m³)', '用气 (m³)'], bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '12%', containLabel: true },
    xAxis: {
      type: 'category',
      data: months,
      axisLine: { lineStyle: { color: '#e5e7eb' } },
      axisLabel: { color: '#6b7280' },
    },
    yAxis: [
      {
        type: 'value',
        name: 'kWh / m³',
        axisLabel: { color: '#6b7280' },
        splitLine: { lineStyle: { color: '#f3f4f6' } },
      },
    ],
    series: [
      {
        name: '用电 (kWh)',
        type: 'bar',
        data: energyData.electricity.map((i) => i.value),
        itemStyle: { color: '#f59e0b', borderRadius: [4, 4, 0, 0] },
      },
      {
        name: '用水 (m³)',
        type: 'line',
        data: energyData.water.map((i) => i.value),
        smooth: true,
        lineStyle: { color: '#2563eb', width: 2 },
        itemStyle: { color: '#2563eb' },
      },
      {
        name: '用气 (m³)',
        type: 'line',
        data: energyData.gas.map((i) => i.value),
        smooth: true,
        lineStyle: { color: '#ef4444', width: 2 },
        itemStyle: { color: '#ef4444' },
      },
    ],
  })
}

function handleResize() {
  chart?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chart?.dispose()
})
</script>

<style lang="scss" scoped>
.stats-row {
  margin-bottom: $spacing-md;
}

.card-title {
  font-size: $font-size-lg;
  font-weight: 600;
}

.chart-container {
  height: 350px;
}
</style>
