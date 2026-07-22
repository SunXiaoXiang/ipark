<template>
  <div class="page-container">
    <div class="page-header">
      <h2>招商代办</h2>
      <p>管理招商项目代办事项</p>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-radio-group v-model="filterStatus">
          <el-radio-button value="">
            全部
          </el-radio-button>
          <el-radio-button value="pending">
            待处理
          </el-radio-button>
          <el-radio-button value="processing">
            办理中
          </el-radio-button>
          <el-radio-button value="overdue">
            已逾期
          </el-radio-button>
          <el-radio-button value="completed">
            已完成
          </el-radio-button>
        </el-radio-group>
        <el-button
          type="primary"
          :icon="Plus"
          style="margin-left: auto"
        >
          新增代办
        </el-button>
      </div>

      <el-table
        :data="filteredItems"
        stripe
      >
        <el-table-column
          prop="title"
          label="代办事项"
          min-width="220"
        />
        <el-table-column
          prop="type"
          label="类型"
          width="100"
        >
          <template #default="{ row }">
            <el-tag
              size="small"
              effect="plain"
            >
              {{ row.type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="company"
          label="关联企业"
          width="150"
        />
        <el-table-column
          prop="project"
          label="关联项目"
          width="160"
        />
        <el-table-column
          prop="handler"
          label="经办人"
          width="80"
        />
        <el-table-column
          prop="deadline"
          label="截止日期"
          width="110"
        />
        <el-table-column
          label="优先级"
          width="80"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="priorityMap[row.priority]"
              size="small"
              effect="dark"
            >
              {{ priorityLabel[row.priority] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          label="状态"
          width="90"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="agencyStatusMap[row.status]"
              size="small"
            >
              {{ agencyStatusLabel[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="120"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-if="row.status === 'pending'"
              type="primary"
              link
              size="small"
            >
              开始办理
            </el-button>
            <el-button
              v-else-if="row.status === 'processing'"
              type="success"
              link
              size="small"
            >
              完成
            </el-button>
            <el-button
              type="info"
              link
              size="small"
            >
              详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { agencyItems } from '@/mock/investment'
import type { TagType } from '@/types/common'

const filterStatus = ref('')

const agencyStatusMap: Record<string, TagType> = { pending: 'info', processing: 'warning', completed: 'success', overdue: 'danger' }
const agencyStatusLabel: Record<string, string> = { pending: '待处理', processing: '办理中', completed: '已完成', overdue: '已逾期' }
const priorityMap: Record<string, TagType> = { high: 'danger', medium: 'warning', low: 'info' }
const priorityLabel: Record<string, string> = { high: '高', medium: '中', low: '低' }

const filteredItems = computed(() => {
  if (!filterStatus.value) return agencyItems
  return agencyItems.filter((i) => i.status === filterStatus.value)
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
