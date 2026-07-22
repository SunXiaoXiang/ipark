<template>
  <div class="page-container">
    <div class="page-header">
      <h2>装修审批</h2>
      <p>管理入驻企业装修申请与审批</p>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-select
          v-model="filterStatus"
          placeholder="审批状态"
          clearable
          style="width: 130px"
        >
          <el-option
            label="待审批"
            value="pending"
          />
          <el-option
            label="已批准"
            value="approved"
          />
          <el-option
            label="施工中"
            value="in-progress"
          />
          <el-option
            label="已完工"
            value="completed"
          />
          <el-option
            label="已驳回"
            value="rejected"
          />
        </el-select>
        <el-button
          type="primary"
          :icon="Plus"
          style="margin-left: auto"
        >
          新增申请
        </el-button>
      </div>

      <el-table
        :data="filteredApprovals"
        stripe
      >
        <el-table-column
          prop="company"
          label="申请企业"
          min-width="160"
        />
        <el-table-column
          label="位置"
          width="140"
        >
          <template #default="{ row }">
            {{ row.building }} {{ row.room }}
          </template>
        </el-table-column>
        <el-table-column
          label="面积"
          width="90"
          align="right"
        >
          <template #default="{ row }">
            {{ row.area }} m²
          </template>
        </el-table-column>
        <el-table-column
          prop="type"
          label="装修类型"
          width="100"
        />
        <el-table-column
          prop="contractor"
          label="施工单位"
          width="130"
        />
        <el-table-column
          label="计划工期"
          width="180"
        >
          <template #default="{ row }">
            {{ row.expectedStart }} ~ {{ row.expectedEnd }}
          </template>
        </el-table-column>
        <el-table-column
          prop="applyDate"
          label="申请日期"
          width="110"
        />
        <el-table-column
          label="状态"
          width="90"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="decorStatusMap[row.status]"
              size="small"
            >
              {{ decorStatusLabel[row.status] }}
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
              审批
            </el-button>
            <el-button
              v-else-if="row.status === 'in-progress'"
              type="success"
              link
              size="small"
            >
              验收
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
import { decorationApprovals } from '@/mock/investment'
import type { TagType } from '@/types/common'

const filterStatus = ref('')

const decorStatusMap: Record<string, TagType> = { pending: 'warning', approved: 'primary', rejected: 'danger', 'in-progress': 'info', completed: 'success' }
const decorStatusLabel: Record<string, string> = { pending: '待审批', approved: '已批准', rejected: '已驳回', 'in-progress': '施工中', completed: '已完工' }

const filteredApprovals = computed(() => {
  if (!filterStatus.value) return decorationApprovals
  return decorationApprovals.filter((a) => a.status === filterStatus.value)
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
