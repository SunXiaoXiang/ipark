<template>
  <div class="page-container">
    <div class="page-header">
      <h2>合同管理</h2>
      <p>管理租户租赁合同</p>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-input
          v-model="searchText"
          placeholder="搜索合同编号/租户"
          clearable
          style="width: 240px"
          :prefix-icon="Search"
        />
        <el-select
          v-model="filterStatus"
          placeholder="合同状态"
          clearable
          style="width: 130px"
        >
          <el-option
            label="履行中"
            value="active"
          />
          <el-option
            label="即将到期"
            value="expiring"
          />
          <el-option
            label="已到期"
            value="expired"
          />
        </el-select>
      </div>

      <!-- Expiring warning -->
      <el-alert
        title="租约到期预警"
        :description="`有 ${expiringCount} 份合同将在60天内到期，请及时安排续签。`"
        type="warning"
        show-icon
        :closable="false"
        class="expire-alert"
      />

      <el-table
        :data="filteredContracts"
        stripe
      >
        <el-table-column
          prop="id"
          label="合同编号"
          width="140"
        />
        <el-table-column
          prop="tenant"
          label="租户"
          min-width="170"
        />
        <el-table-column
          prop="rooms"
          label="租赁房间"
          width="120"
        />
        <el-table-column
          prop="startDate"
          label="起始日期"
          width="110"
        />
        <el-table-column
          prop="endDate"
          label="到期日期"
          width="110"
        />
        <el-table-column
          label="月租金 (元)"
          width="120"
          align="right"
        >
          <template #default="{ row }">
            {{ row.monthlyRent.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column
          label="递增率"
          width="80"
          align="center"
        >
          <template #default="{ row }">
            {{ row.incrementRate }}%
          </template>
        </el-table-column>
        <el-table-column
          label="状态"
          width="110"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="contractStatusMap[row.status]"
              size="small"
            >
              {{ contractLabel[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="120"
          align="center"
          fixed="right"
        >
          <template #default>
            <el-button
              type="primary"
              link
              size="small"
            >
              查看
            </el-button>
            <el-button
              type="warning"
              link
              size="small"
            >
              续签
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { contracts } from '@/mock/lease'
import type { TagType } from '@/types/common'

const searchText = ref('')
const filterStatus = ref('')

const contractStatusMap: Record<string, TagType> = {
  active: 'success',
  expiring: 'warning',
  expired: 'danger',
  terminated: 'info',
}

const contractLabel: Record<string, string> = {
  active: '履行中',
  expiring: '即将到期',
  expired: '已到期',
  terminated: '已终止',
}

const expiringCount = computed(() => contracts.filter((c) => c.status === 'expiring').length)

const filteredContracts = computed(() => {
  return contracts.filter((c) => {
    if (filterStatus.value && c.status !== filterStatus.value) return false
    if (searchText.value) {
      const s = searchText.value.toLowerCase()
      return c.id.toLowerCase().includes(s) || c.tenant.toLowerCase().includes(s)
    }
    return true
  })
})
</script>

<style lang="scss" scoped>
.filter-bar {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
}

.expire-alert {
  margin-bottom: $spacing-md;
}
</style>
