<template>
  <div class="page-container">
    <div class="page-header">
      <h2>招商项目</h2>
      <p>管理招商引资项目全流程</p>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-select
          v-model="filterStatus"
          placeholder="项目状态"
          clearable
          style="width: 130px"
        >
          <el-option
            label="洽谈中"
            value="negotiating"
          />
          <el-option
            label="已签约"
            value="signed"
          />
          <el-option
            label="入驻中"
            value="settling"
          />
          <el-option
            label="已入驻"
            value="settled"
          />
        </el-select>
        <el-button
          type="primary"
          :icon="Plus"
          style="margin-left: auto"
        >
          新建项目
        </el-button>
      </div>

      <el-table
        :data="filteredProjects"
        stripe
      >
        <el-table-column
          prop="name"
          label="项目名称"
          min-width="170"
        />
        <el-table-column
          prop="company"
          label="企业"
          width="150"
        />
        <el-table-column
          prop="industry"
          label="行业"
          width="90"
        />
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
          prop="building"
          label="落位"
          width="100"
        />
        <el-table-column
          prop="investment"
          label="投资额"
          width="90"
        />
        <el-table-column
          label="预计税收(万)"
          width="110"
          align="right"
        >
          <template #default="{ row }">
            {{ row.expectedTax }}
          </template>
        </el-table-column>
        <el-table-column
          label="进度"
          width="150"
        >
          <template #default="{ row }">
            <el-progress
              :percentage="row.progress"
              :stroke-width="8"
              :color="row.progress === 100 ? '#10b981' : '#2563eb'"
            />
          </template>
        </el-table-column>
        <el-table-column
          label="状态"
          width="90"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="projStatusMap[row.status]"
              size="small"
            >
              {{ projStatusLabel[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="manager"
          label="负责人"
          width="80"
        />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { projects } from '@/mock/investment'
import type { TagType } from '@/types/common'

const filterStatus = ref('')

const projStatusMap: Record<string, TagType> = { negotiating: 'warning', signed: 'primary', settling: 'info', settled: 'success', terminated: 'danger' }
const projStatusLabel: Record<string, string> = { negotiating: '洽谈中', signed: '已签约', settling: '入驻中', settled: '已入驻', terminated: '已终止' }

const filteredProjects = computed(() => {
  if (!filterStatus.value) return projects
  return projects.filter((p) => p.status === filterStatus.value)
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
