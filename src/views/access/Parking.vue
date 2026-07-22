<template>
  <div class="page-container">
    <div class="page-header">
      <h2>停车管理</h2>
      <p>管理园区停车位与车辆出入</p>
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
              <Place />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ parkingStats.totalSpaces }}
            </div>
            <div class="stat-label">
              总车位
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
              <Van />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ parkingStats.usedSpaces }}
            </div>
            <div class="stat-label">
              已使用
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
              <Postcard />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ parkingStats.monthlyCards }}
            </div>
            <div class="stat-label">
              月卡车辆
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
              <Timer />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ parkingStats.todayTemporary }}
            </div>
            <div class="stat-label">
              今日临时车
            </div>
          </div>
        </div>
      </el-col>
    </el-row>

    <el-card>
      <template #header>
        <span class="card-title">车辆出入记录</span>
      </template>
      <el-table
        :data="parkingRecords"
        stripe
      >
        <el-table-column
          prop="plate"
          label="车牌号"
          width="120"
        />
        <el-table-column
          label="类型"
          width="90"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="row.type === 'monthly' ? 'primary' : 'warning'"
              size="small"
              effect="plain"
            >
              {{ row.type === 'monthly' ? '月卡' : '临时' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="owner"
          label="车主"
          width="90"
        >
          <template #default="{ row }">
            {{ row.owner || '—' }}
          </template>
        </el-table-column>
        <el-table-column
          prop="area"
          label="区域"
          width="80"
          align="center"
        />
        <el-table-column
          prop="entryTime"
          label="入场时间"
          width="160"
        />
        <el-table-column
          prop="exitTime"
          label="出场时间"
          width="160"
        >
          <template #default="{ row }">
            {{ row.exitTime || '在场' }}
          </template>
        </el-table-column>
        <el-table-column
          label="费用"
          width="80"
          align="right"
        >
          <template #default="{ row }">
            {{ row.fee ? `¥${row.fee}` : '—' }}
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { Place, Van, Postcard, Timer } from '@element-plus/icons-vue'
import { parkingStats, parkingRecords } from '@/mock/access'
</script>

<style lang="scss" scoped>
.stats-row {
  margin-bottom: $spacing-md;
}

.card-title {
  font-size: $font-size-lg;
  font-weight: 600;
}
</style>
