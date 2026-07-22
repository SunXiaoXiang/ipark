<template>
  <div class="page-container">
    <div class="page-header">
      <h2>资产总览</h2>
      <p>园区房产资源概况</p>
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
              <OfficeBuilding />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ assetStats.totalBuildings }}
            </div>
            <div class="stat-label">
              楼栋总数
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
              <FullScreen />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ (assetStats.totalArea / 10000).toFixed(1) }}万m²
            </div>
            <div class="stat-label">
              总面积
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
              <House />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ assetStats.totalRooms }}
            </div>
            <div class="stat-label">
              房间总数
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
              <PieChart />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ assetStats.vacancyRate }}%
            </div>
            <div class="stat-label">
              空置率
            </div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- Buildings -->
    <el-card>
      <template #header>
        <span class="card-title">楼栋信息</span>
      </template>
      <el-table
        :data="buildings"
        stripe
      >
        <el-table-column
          prop="name"
          label="楼栋名称"
          min-width="180"
        />
        <el-table-column
          prop="floors"
          label="楼层数"
          width="100"
          align="center"
        />
        <el-table-column
          label="总面积 (m²)"
          width="130"
          align="right"
        >
          <template #default="{ row }">
            {{ row.totalArea.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column
          label="已租面积 (m²)"
          width="130"
          align="right"
        >
          <template #default="{ row }">
            {{ row.rentedArea.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column
          label="出租率"
          width="200"
        >
          <template #default="{ row }">
            <div class="progress-cell">
              <el-progress
                :percentage="Math.round((row.rentedArea / row.totalArea) * 100)"
                :color="getProgressColor(row.rentedArea / row.totalArea)"
                :stroke-width="8"
              />
            </div>
          </template>
        </el-table-column>
        <el-table-column
          label="状态"
          width="100"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="row.rentedArea / row.totalArea > 0.85 ? 'success' : 'warning'"
              size="small"
            >
              {{ row.rentedArea / row.totalArea > 0.85 ? '满租' : '有空置' }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { assetStats, buildings } from '@/mock/asset'
import { OfficeBuilding, FullScreen, House, PieChart } from '@element-plus/icons-vue'

function getProgressColor(rate: number) {
  if (rate > 0.85) return '#10b981'
  if (rate > 0.7) return '#f59e0b'
  return '#ef4444'
}
</script>

<style lang="scss" scoped>
.stats-row {
  margin-bottom: $spacing-lg;
}

.card-title {
  font-size: $font-size-lg;
  font-weight: 600;
}

.progress-cell {
  padding-right: 12px;
}
</style>
