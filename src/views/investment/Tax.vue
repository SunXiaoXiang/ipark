<template>
  <div class="page-container">
    <div class="page-header">
      <h2>税收管理</h2>
      <p>园区企业税收统计与管理</p>
    </div>

    <!-- Stats -->
    <el-row
      :gutter="16"
      class="stats-row"
    >
      <el-col :span="6">
        <div class="stat-card">
          <div
            class="stat-icon"
            style="background-color: #eff6ff"
          >
            <el-icon color="#2563eb">
              <Coin />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ taxSummary.totalTax2026 }}万
            </div>
            <div class="stat-label">
              2026年累计税收
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card">
          <div
            class="stat-icon"
            style="background-color: #ecfdf5"
          >
            <el-icon color="#10b981">
              <TrendCharts />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              +{{ taxSummary.growthRate }}%
            </div>
            <div class="stat-label">
              同比增长
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card">
          <div
            class="stat-icon"
            style="background-color: #f5f3ff"
          >
            <el-icon color="#8b5cf6">
              <OfficeBuilding />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ taxSummary.enterpriseCount }}
            </div>
            <div class="stat-label">
              纳税企业数
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card">
          <div
            class="stat-icon"
            style="background-color: #fffbeb"
          >
            <el-icon color="#f59e0b">
              <DataAnalysis />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ taxSummary.avgTaxPerEnterprise }}万
            </div>
            <div class="stat-label">
              企业平均税收
            </div>
          </div>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="16">
      <!-- Chart -->
      <el-col :span="10">
        <el-card>
          <template #header>
            <span class="card-title">行业税收分布</span>
          </template>
          <div
            ref="pieChartRef"
            class="chart-container"
          />
        </el-card>
      </el-col>

      <!-- Table -->
      <el-col :span="14">
        <el-card>
          <template #header>
            <span class="card-title">税收明细（2026 Q2）</span>
          </template>
          <el-table
            :data="taxRecords"
            stripe
            size="small"
          >
            <el-table-column
              prop="company"
              label="企业"
              min-width="150"
            />
            <el-table-column
              prop="industry"
              label="行业"
              width="80"
            />
            <el-table-column
              prop="taxType"
              label="税种"
              width="100"
            />
            <el-table-column
              label="金额(万)"
              width="90"
              align="right"
            >
              <template #default="{ row }">
                {{ row.amount }}
              </template>
            </el-table-column>
            <el-table-column
              label="状态"
              width="90"
              align="center"
            >
              <template #default="{ row }">
                <el-tag
                  :type="taxStatusMap[row.status]"
                  size="small"
                >
                  {{ taxStatusLabel[row.status] }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { Coin, TrendCharts, OfficeBuilding, DataAnalysis } from '@element-plus/icons-vue'
import { taxSummary, taxRecords, taxByIndustry } from '@/mock/investment'
import type { TagType } from '@/types/common'

const pieChartRef = ref<HTMLElement>()
let pieChart: echarts.ECharts | null = null

const taxStatusMap: Record<string, TagType> = { declared: 'warning', paid: 'success', overdue: 'danger' }
const taxStatusLabel: Record<string, string> = { declared: '已申报', paid: '已缴纳', overdue: '逾期' }

function initChart() {
  if (!pieChartRef.value) return
  pieChart = echarts.init(pieChartRef.value)
  pieChart.setOption({
    tooltip: { trigger: 'item', formatter: '{b}: {c}万 ({d}%)' },
    legend: { bottom: '5%', left: 'center' },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
        label: { show: false },
        emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
        data: taxByIndustry.map((i) => ({ name: i.industry, value: i.amount })),
        color: ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#6b7280'],
      },
    ],
  })
}

function handleResize() {
  pieChart?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  pieChart?.dispose()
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
  height: 300px;
}
</style>
