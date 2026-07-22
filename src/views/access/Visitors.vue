<template>
  <div class="page-container">
    <div class="page-header">
      <h2>访客管理</h2>
      <p>管理访客预约与来访记录</p>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-radio-group v-model="filterStatus">
          <el-radio-button value="">
            全部
          </el-radio-button>
          <el-radio-button value="pending">
            待审批
          </el-radio-button>
          <el-radio-button value="approved">
            已批准
          </el-radio-button>
          <el-radio-button value="checkedin">
            已签到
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
          新增预约
        </el-button>
      </div>

      <el-table
        :data="filteredVisitors"
        stripe
      >
        <el-table-column
          prop="name"
          label="访客姓名"
          width="100"
        />
        <el-table-column
          prop="phone"
          label="联系电话"
          width="130"
        />
        <el-table-column
          prop="visitCompany"
          label="拜访企业"
          min-width="160"
        />
        <el-table-column
          prop="visitPerson"
          label="被访人"
          width="90"
        />
        <el-table-column
          prop="purpose"
          label="来访事由"
          width="100"
        />
        <el-table-column
          prop="expectedTime"
          label="预约时间"
          width="150"
        />
        <el-table-column
          label="状态"
          width="100"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="statusMap[row.status]"
              size="small"
            >
              {{ statusLabel[row.status] }}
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
              v-else-if="row.status === 'approved'"
              type="success"
              link
              size="small"
            >
              签到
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
import { Plus } from '@element-plus/icons-vue'
import { visitors } from '@/mock/access'
import type { TagType } from '@/types/common'

const filterStatus = ref('')

const statusMap: Record<string, TagType> = {
  pending: 'warning',
  approved: 'primary',
  checkedin: 'success',
  completed: 'info',
}
const statusLabel: Record<string, string> = {
  pending: '待审批',
  approved: '已批准',
  checkedin: '已签到',
  completed: '已完成',
}

const filteredVisitors = computed(() => {
  if (!filterStatus.value) return visitors
  return visitors.filter((v) => v.status === filterStatus.value)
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
