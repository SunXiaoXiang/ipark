<template>
  <div class="page-container">
    <div class="page-header">
      <h2>企业通讯录</h2>
      <p>园区入驻企业目录</p>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-input
          v-model="searchText"
          placeholder="搜索企业名称/行业"
          clearable
          style="width: 240px"
          :prefix-icon="Search"
        />
      </div>

      <el-table
        :data="filteredEnterprises"
        stripe
      >
        <el-table-column
          prop="name"
          label="企业名称"
          min-width="200"
        />
        <el-table-column
          prop="industry"
          label="行业"
          width="100"
        />
        <el-table-column
          label="位置"
          width="120"
        >
          <template #default="{ row }">
            {{ row.building }} {{ row.floor }}
          </template>
        </el-table-column>
        <el-table-column
          prop="contact"
          label="联系人"
          width="90"
        />
        <el-table-column
          prop="phone"
          label="电话"
          width="150"
        />
        <el-table-column
          prop="email"
          label="邮箱"
          min-width="170"
        />
        <el-table-column
          prop="employees"
          label="人数"
          width="70"
          align="center"
        />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { enterprises } from '@/mock/service'

const searchText = ref('')

const filteredEnterprises = computed(() => {
  if (!searchText.value) return enterprises
  const s = searchText.value.toLowerCase()
  return enterprises.filter(
    (e) => e.name.toLowerCase().includes(s) || e.industry.includes(s)
  )
})
</script>

<style lang="scss" scoped>
.filter-bar {
  margin-bottom: $spacing-md;
}
</style>
