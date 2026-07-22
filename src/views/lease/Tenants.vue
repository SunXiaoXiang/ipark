<template>
  <div class="page-container">
    <div class="page-header">
      <h2>租户管理</h2>
      <p>管理园区入驻企业信息</p>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-input
          v-model="searchText"
          placeholder="搜索企业名称/联系人"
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
            label="正常"
            value="active"
          />
          <el-option
            label="即将到期"
            value="expiring"
          />
        </el-select>
        <el-button
          type="primary"
          :icon="Plus"
        >
          新增租户
        </el-button>
      </div>

      <el-table
        :data="filteredTenants"
        stripe
      >
        <el-table-column
          prop="name"
          label="企业名称"
          min-width="180"
        />
        <el-table-column
          prop="industry"
          label="行业"
          width="100"
        />
        <el-table-column
          prop="contact"
          label="联系人"
          width="90"
        />
        <el-table-column
          prop="phone"
          label="联系电话"
          width="130"
        />
        <el-table-column
          prop="building"
          label="楼栋"
          width="80"
          align="center"
        />
        <el-table-column
          label="房间"
          width="120"
        >
          <template #default="{ row }">
            {{ row.rooms.join(', ') }}
          </template>
        </el-table-column>
        <el-table-column
          label="面积 (m²)"
          width="100"
          align="right"
        >
          <template #default="{ row }">
            {{ row.area }}
          </template>
        </el-table-column>
        <el-table-column
          prop="moveInDate"
          label="入驻时间"
          width="120"
        />
        <el-table-column
          label="合同状态"
          width="110"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="row.contractStatus === 'active' ? 'success' : 'warning'"
              size="small"
            >
              {{ row.contractStatus === 'active' ? '正常' : '即将到期' }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, Plus } from '@element-plus/icons-vue'
import { tenants } from '@/mock/lease'

const searchText = ref('')
const filterStatus = ref('')

const filteredTenants = computed(() => {
  return tenants.filter((t) => {
    if (filterStatus.value && t.contractStatus !== filterStatus.value) return false
    if (searchText.value) {
      const s = searchText.value.toLowerCase()
      return t.name.toLowerCase().includes(s) || t.contact.includes(s)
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
</style>
