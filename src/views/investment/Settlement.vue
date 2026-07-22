<template>
  <div class="page-container">
    <div class="page-header">
      <h2>项目入驻</h2>
      <p>管理项目入驻流程与进度</p>
    </div>

    <div class="settlement-list">
      <el-card
        v-for="item in settlements"
        :key="item.id"
        class="settlement-card"
      >
        <div class="settlement-header">
          <div class="settlement-info">
            <h3>{{ item.project }}</h3>
            <p>{{ item.company }} · {{ item.building }} · {{ item.area }} m²</p>
          </div>
          <el-tag
            :type="settleStatusMap[item.status]"
            size="default"
          >
            {{ settleStatusLabel[item.status] }}
          </el-tag>
        </div>

        <el-steps
          :active="getActiveStep(item)"
          finish-status="success"
          align-center
          class="settlement-steps"
        >
          <el-step
            v-for="step in item.steps"
            :key="step.name"
            :title="step.name"
          />
        </el-steps>

        <div class="settlement-meta">
          <span>申请日期：{{ item.applyDate }}</span>
          <span>预计入驻：{{ item.expectedDate }}</span>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { settlements } from '@/mock/investment'
import type { Settlement } from '@/mock/investment'
import type { TagType } from '@/types/common'

const settleStatusMap: Record<string, TagType> = { applying: 'info', reviewing: 'warning', approved: 'primary', completed: 'success' }
const settleStatusLabel: Record<string, string> = { applying: '申请中', reviewing: '审核中', approved: '已批准', completed: '已完成' }

function getActiveStep(item: Settlement) {
  const idx = item.steps.findIndex((s) => !s.done)
  return idx === -1 ? item.steps.length : idx
}
</script>

<style lang="scss" scoped>
.settlement-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.settlement-card {
  .settlement-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: $spacing-lg;

    h3 {
      font-size: $font-size-lg;
      font-weight: 600;
      margin-bottom: 4px;
    }

    p {
      font-size: $font-size-sm;
      color: $text-secondary;
    }
  }

  .settlement-steps {
    margin-bottom: $spacing-lg;
  }

  .settlement-meta {
    display: flex;
    gap: $spacing-xl;
    font-size: $font-size-sm;
    color: $text-secondary;
  }
}
</style>
