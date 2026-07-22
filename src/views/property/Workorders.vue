<template>
  <div class="page-container">
    <div class="page-header">
      <h2>工单管理</h2>
      <p>管理报修、投诉、建议等工单</p>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-radio-group
          v-model="filterStatus"
          size="default"
        >
          <el-radio-button value="">
            全部
          </el-radio-button>
          <el-radio-button value="pending">
            待派单
          </el-radio-button>
          <el-radio-button value="processing">
            处理中
          </el-radio-button>
          <el-radio-button value="completed">
            已完成
          </el-radio-button>
        </el-radio-group>
        <el-select
          v-model="filterType"
          placeholder="工单类型"
          clearable
          style="width: 120px"
        >
          <el-option
            label="报修"
            value="repair"
          />
          <el-option
            label="投诉"
            value="complaint"
          />
          <el-option
            label="建议"
            value="suggestion"
          />
          <el-option
            label="咨询"
            value="consultation"
          />
        </el-select>
        <el-button
          type="primary"
          :icon="Plus"
          style="margin-left: auto"
        >
          新建工单
        </el-button>
      </div>

      <el-table
        :data="filteredOrders"
        stripe
      >
        <el-table-column
          prop="id"
          label="工单编号"
          width="170"
        />
        <el-table-column
          prop="title"
          label="标题"
          min-width="200"
        />
        <el-table-column
          label="类型"
          width="80"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              size="small"
              :type="typeMap[row.type].tag"
              effect="plain"
            >
              {{ typeMap[row.type].label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="location"
          label="位置"
          width="140"
        />
        <el-table-column
          prop="reporter"
          label="报单人"
          width="80"
        />
        <el-table-column
          prop="createTime"
          label="创建时间"
          width="150"
        />
        <el-table-column
          label="优先级"
          width="80"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              size="small"
              :type="priorityMap[row.priority]"
              effect="dark"
            >
              {{ priorityLabel[row.priority] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          label="状态"
          width="100"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              size="small"
              :type="statusMap[row.status]"
            >
              {{ statusLabel[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="handler"
          label="处理人"
          width="90"
        >
          <template #default="{ row }">
            {{ row.handler || '—' }}
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { workorders } from '@/mock/property'
import type { TagType } from '@/types/common'

const filterStatus = ref('')
const filterType = ref('')

const typeMap: Record<string, { label: string; tag: TagType }> = {
  repair: { label: '报修', tag: 'danger' },
  complaint: { label: '投诉', tag: 'warning' },
  suggestion: { label: '建议', tag: 'success' },
  consultation: { label: '咨询', tag: 'info' },
}

const statusMap: Record<string, TagType> = { pending: 'danger', processing: 'warning', completed: 'success' }
const statusLabel: Record<string, string> = { pending: '待派单', processing: '处理中', completed: '已完成' }
const priorityMap: Record<string, TagType> = { high: 'danger', medium: 'warning', low: 'info' }
const priorityLabel: Record<string, string> = { high: '高', medium: '中', low: '低' }

const filteredOrders = computed(() => {
  return workorders.filter((o) => {
    if (filterStatus.value && o.status !== filterStatus.value) return false
    if (filterType.value && o.type !== filterType.value) return false
    return true
  })
})
</script>

<style lang="scss" scoped>
.filter-bar {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
}
</style>
