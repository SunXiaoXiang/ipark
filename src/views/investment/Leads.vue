<template>
  <div class="page-container">
    <div class="page-header">
      <h2>招商线索</h2>
      <p>管理招商引资线索与跟进</p>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-radio-group v-model="filterStatus">
          <el-radio-button value="">
            全部
          </el-radio-button>
          <el-radio-button value="new">
            新线索
          </el-radio-button>
          <el-radio-button value="following">
            跟进中
          </el-radio-button>
          <el-radio-button value="converted">
            已转化
          </el-radio-button>
          <el-radio-button value="invalid">
            无效
          </el-radio-button>
        </el-radio-group>
        <el-input
          v-model="searchText"
          placeholder="搜索企业/联系人"
          clearable
          style="width: 200px; margin-left: auto"
          :prefix-icon="Search"
        />
        <el-button
          type="primary"
          :icon="Plus"
        >
          新增线索
        </el-button>
      </div>

      <el-table
        :data="filteredLeads"
        stripe
      >
        <el-table-column
          prop="company"
          label="企业名称"
          min-width="180"
        />
        <el-table-column
          prop="contact"
          label="联系人"
          width="80"
        />
        <el-table-column
          prop="phone"
          label="电话"
          width="120"
        />
        <el-table-column
          prop="source"
          label="来源"
          width="100"
        />
        <el-table-column
          prop="industry"
          label="行业"
          width="90"
        />
        <el-table-column
          label="需求面积"
          width="100"
          align="right"
        >
          <template #default="{ row }">
            {{ row.demandArea }} m²
          </template>
        </el-table-column>
        <el-table-column
          prop="budget"
          label="预算"
          width="120"
        />
        <el-table-column
          label="状态"
          width="90"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="leadStatusMap[row.status]"
              size="small"
            >
              {{ leadStatusLabel[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="follower"
          label="跟进人"
          width="80"
        >
          <template #default="{ row }">
            {{ row.follower || '—' }}
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          label="创建时间"
          width="110"
        />
        <el-table-column
          label="操作"
          width="120"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-if="row.status === 'new'"
              type="primary"
              link
              size="small"
            >
              分配
            </el-button>
            <el-button
              v-if="row.status === 'following'"
              type="success"
              link
              size="small"
            >
              转化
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
import { Search, Plus } from '@element-plus/icons-vue'
import { leads } from '@/mock/investment'
import type { TagType } from '@/types/common'

const filterStatus = ref('')
const searchText = ref('')

const leadStatusMap: Record<string, TagType> = { new: 'info', following: 'warning', converted: 'success', invalid: 'danger' }
const leadStatusLabel: Record<string, string> = { new: '新线索', following: '跟进中', converted: '已转化', invalid: '无效' }

const filteredLeads = computed(() => {
  return leads.filter((l) => {
    if (filterStatus.value && l.status !== filterStatus.value) return false
    if (searchText.value) {
      const s = searchText.value.toLowerCase()
      return l.company.toLowerCase().includes(s) || l.contact.includes(s)
    }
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
