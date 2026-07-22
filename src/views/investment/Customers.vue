<template>
  <div class="page-container">
    <div class="page-header">
      <h2>客户管理</h2>
      <p>管理招商客户信息与跟进状态</p>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-select
          v-model="filterLevel"
          placeholder="客户等级"
          clearable
          style="width: 120px"
        >
          <el-option
            label="A级（重点）"
            value="A"
          />
          <el-option
            label="B级（意向）"
            value="B"
          />
          <el-option
            label="C级（普通）"
            value="C"
          />
        </el-select>
        <el-select
          v-model="filterStatus"
          placeholder="客户状态"
          clearable
          style="width: 120px"
        >
          <el-option
            label="潜在"
            value="potential"
          />
          <el-option
            label="洽谈中"
            value="negotiating"
          />
          <el-option
            label="已签约"
            value="signed"
          />
          <el-option
            label="已入驻"
            value="settled"
          />
        </el-select>
        <el-input
          v-model="searchText"
          placeholder="搜索企业名称"
          clearable
          style="width: 200px; margin-left: auto"
          :prefix-icon="Search"
        />
        <el-button
          type="primary"
          :icon="Plus"
        >
          新增客户
        </el-button>
      </div>

      <el-table
        :data="filteredCustomers"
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
          prop="industry"
          label="行业"
          width="90"
        />
        <el-table-column
          label="等级"
          width="70"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="row.level === 'A' ? 'danger' : row.level === 'B' ? 'warning' : 'info'"
              size="small"
              effect="dark"
            >
              {{ row.level }}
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
              :type="custStatusMap[row.status]"
              size="small"
            >
              {{ custStatusLabel[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="source"
          label="来源"
          width="100"
        />
        <el-table-column
          prop="follower"
          label="负责人"
          width="80"
        />
        <el-table-column
          prop="lastFollow"
          label="最近跟进"
          width="110"
        />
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
              跟进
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
import { customers } from '@/mock/investment'
import type { TagType } from '@/types/common'

const filterLevel = ref('')
const filterStatus = ref('')
const searchText = ref('')

const custStatusMap: Record<string, TagType> = { potential: 'info', negotiating: 'warning', signed: 'primary', settled: 'success' }
const custStatusLabel: Record<string, string> = { potential: '潜在', negotiating: '洽谈中', signed: '已签约', settled: '已入驻' }

const filteredCustomers = computed(() => {
  return customers.filter((c) => {
    if (filterLevel.value && c.level !== filterLevel.value) return false
    if (filterStatus.value && c.status !== filterStatus.value) return false
    if (searchText.value && !c.company.toLowerCase().includes(searchText.value.toLowerCase())) return false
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
