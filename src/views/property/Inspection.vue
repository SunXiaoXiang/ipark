<template>
  <div class="page-container">
    <div class="page-header">
      <h2>设备巡检</h2>
      <p>管理巡检计划与记录</p>
    </div>

    <el-card>
      <template #header>
        <div class="card-header">
          <span class="card-title">巡检计划</span>
          <el-button
            type="primary"
            size="small"
            :icon="Plus"
          >
            新增计划
          </el-button>
        </div>
      </template>

      <el-table
        :data="inspectionPlans"
        stripe
      >
        <el-table-column
          prop="id"
          label="编号"
          width="100"
        />
        <el-table-column
          prop="name"
          label="巡检项目"
          min-width="180"
        />
        <el-table-column
          prop="area"
          label="巡检区域"
          width="140"
        />
        <el-table-column
          prop="frequency"
          label="频率"
          width="80"
          align="center"
        />
        <el-table-column
          prop="items"
          label="检查项"
          width="80"
          align="center"
        />
        <el-table-column
          prop="inspector"
          label="负责人"
          width="90"
        />
        <el-table-column
          prop="nextDate"
          label="下次巡检"
          width="120"
        />
        <el-table-column
          label="状态"
          width="100"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="row.status === 'normal' ? 'success' : 'danger'"
              size="small"
            >
              {{ row.status === 'normal' ? '正常' : '已逾期' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="140"
          align="center"
          fixed="right"
        >
          <template #default>
            <el-button
              type="primary"
              link
              size="small"
            >
              执行巡检
            </el-button>
            <el-button
              type="info"
              link
              size="small"
            >
              历史记录
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { Plus } from '@element-plus/icons-vue'
import { inspectionPlans } from '@/mock/property'
</script>

<style lang="scss" scoped>
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-title {
  font-size: $font-size-lg;
  font-weight: 600;
}
</style>
