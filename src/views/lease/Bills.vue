<template>
  <div class="page-container">
    <div class="page-header">
      <h2>账单管理</h2>
      <p>管理租金及物业费账单</p>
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
              <Wallet />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              ¥{{ (billStats.totalReceivable / 10000).toFixed(1) }}万
            </div>
            <div class="stat-label">
              本月应收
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
              <CircleCheck />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              ¥{{ (billStats.totalReceived / 10000).toFixed(1) }}万
            </div>
            <div class="stat-label">
              已收金额
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card">
          <div
            class="stat-icon"
            style="background-color: #fef2f2"
          >
            <el-icon color="#ef4444">
              <Warning />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              ¥{{ (billStats.totalOverdue / 10000).toFixed(1) }}万
            </div>
            <div class="stat-label">
              逾期金额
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
              <TrendCharts />
            </el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              {{ billStats.collectionRate }}%
            </div>
            <div class="stat-label">
              收缴率
            </div>
          </div>
        </div>
      </el-col>
    </el-row>

    <el-card>
      <div class="filter-bar">
        <el-select
          v-model="filterStatus"
          placeholder="账单状态"
          clearable
          style="width: 130px"
        >
          <el-option
            label="已支付"
            value="paid"
          />
          <el-option
            label="待支付"
            value="unpaid"
          />
          <el-option
            label="已逾期"
            value="overdue"
          />
        </el-select>
        <el-select
          v-model="filterType"
          placeholder="费用类型"
          clearable
          style="width: 130px"
        >
          <el-option
            label="租金"
            value="租金"
          />
          <el-option
            label="物业费"
            value="物业费"
          />
        </el-select>
      </div>

      <el-table
        :data="filteredBills"
        stripe
      >
        <el-table-column
          prop="id"
          label="账单编号"
          width="160"
        />
        <el-table-column
          prop="tenant"
          label="租户"
          min-width="170"
        />
        <el-table-column
          prop="type"
          label="类型"
          width="80"
          align="center"
        />
        <el-table-column
          prop="period"
          label="账期"
          width="110"
        />
        <el-table-column
          label="金额 (元)"
          width="120"
          align="right"
        >
          <template #default="{ row }">
            {{ row.amount.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column
          prop="dueDate"
          label="到期日"
          width="110"
        />
        <el-table-column
          label="状态"
          width="100"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="billStatusMap[row.status]"
              size="small"
            >
              {{ billLabel[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="100"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-if="row.status !== 'paid'"
              type="primary"
              link
              size="small"
            >
              确认收款
            </el-button>
            <el-button
              v-else
              type="info"
              link
              size="small"
            >
              查看
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Wallet, CircleCheck, Warning, TrendCharts } from '@element-plus/icons-vue'
import { bills, billStats } from '@/mock/lease'
import type { TagType } from '@/types/common'

const filterStatus = ref('')
const filterType = ref('')

const billStatusMap: Record<string, TagType> = { paid: 'success', unpaid: 'warning', overdue: 'danger' }
const billLabel: Record<string, string> = { paid: '已支付', unpaid: '待支付', overdue: '已逾期' }

const filteredBills = computed(() => {
  return bills.filter((b) => {
    if (filterStatus.value && b.status !== filterStatus.value) return false
    if (filterType.value && b.type !== filterType.value) return false
    return true
  })
})
</script>

<style lang="scss" scoped>
.stats-row {
  margin-bottom: $spacing-md;
}

.filter-bar {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
}
</style>
