<template>
  <div class="page-container">
    <div class="page-header">
      <h2>服务工单</h2>
      <p>企业服务需求提交与跟踪</p>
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
            处理中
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
          提交需求
        </el-button>
      </div>

      <div class="request-list">
        <div
          v-for="req in filteredRequests"
          :key="req.id"
          class="request-item"
        >
          <div class="request-main">
            <div class="request-header">
              <el-tag
                size="small"
                effect="plain"
              >
                {{ req.type }}
              </el-tag>
              <span class="request-title">{{ req.title }}</span>
              <el-tag
                :type="statusMap[req.status]"
                size="small"
              >
                {{ statusLabel[req.status] }}
              </el-tag>
            </div>
            <p class="request-desc">
              {{ req.description }}
            </p>
            <div class="request-meta">
              <span>{{ req.company }}</span>
              <span>{{ req.createTime }}</span>
            </div>
          </div>
          <div class="request-actions">
            <el-button
              v-if="req.status === 'pending'"
              type="primary"
              size="small"
            >
              受理
            </el-button>
            <el-button
              v-else-if="req.status === 'processing'"
              type="success"
              size="small"
            >
              完成
            </el-button>
            <el-button size="small">
              详情
            </el-button>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { serviceRequests } from '@/mock/service'
import type { TagType } from '@/types/common'

const filterStatus = ref('')

const statusMap: Record<string, TagType> = { pending: 'danger', processing: 'warning', completed: 'success' }
const statusLabel: Record<string, string> = { pending: '待处理', processing: '处理中', completed: '已完成' }

const filteredRequests = computed(() => {
  if (!filterStatus.value) return serviceRequests
  return serviceRequests.filter((r) => r.status === filterStatus.value)
})
</script>

<style lang="scss" scoped>
.filter-bar {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-bottom: $spacing-lg;
}

.request-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.request-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-md;
  border: 1px solid $border-color;
  border-radius: $radius-card;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: $shadow-card;
  }
}

.request-main {
  flex: 1;
}

.request-header {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-bottom: $spacing-sm;

  .request-title {
    font-weight: 500;
    color: $text-primary;
  }
}

.request-desc {
  font-size: $font-size-sm;
  color: $text-regular;
  margin-bottom: $spacing-sm;
}

.request-meta {
  display: flex;
  gap: $spacing-lg;
  font-size: $font-size-sm;
  color: $text-secondary;
}

.request-actions {
  display: flex;
  gap: $spacing-sm;
  flex-shrink: 0;
  margin-left: $spacing-lg;
}
</style>
