<template>
  <div class="page-container">
    <div class="page-header">
      <div class="header-row">
        <el-button
          :icon="ArrowLeft"
          circle
          size="small"
          @click="$router.back()"
        />
        <div>
          <h2>房间详情 - {{ detail.id }}</h2>
          <p>{{ detail.building }} {{ detail.floor }}层 {{ detail.roomNo }}室</p>
        </div>
        <el-tag
          :type="detail.status === 'rented' ? 'success' : 'info'"
          class="status-tag"
        >
          {{ detail.status === 'rented' ? '已租' : '空置' }}
        </el-tag>
      </div>
    </div>

    <el-row :gutter="16">
      <!-- Basic Info -->
      <el-col :span="16">
        <el-card class="info-card">
          <template #header>
            <span class="card-title">基本信息</span>
          </template>
          <el-descriptions
            :column="3"
            border
          >
            <el-descriptions-item label="房间编号">
              {{ detail.id }}
            </el-descriptions-item>
            <el-descriptions-item label="面积">
              {{ detail.area }} m²
            </el-descriptions-item>
            <el-descriptions-item label="单价">
              {{ detail.price }} 元/m²/天
            </el-descriptions-item>
            <el-descriptions-item label="类型">
              {{ detail.type === 'office' ? '办公' : '商业' }}
            </el-descriptions-item>
            <el-descriptions-item label="装修">
              {{ detail.decoration }}
            </el-descriptions-item>
            <el-descriptions-item label="朝向">
              {{ detail.orientation }}
            </el-descriptions-item>
            <el-descriptions-item
              label="当前租户"
              :span="3"
            >
              {{ detail.tenant }}
            </el-descriptions-item>
            <el-descriptions-item label="租期">
              {{ detail.leaseStart }} 至 {{ detail.leaseEnd }}
            </el-descriptions-item>
          </el-descriptions>

          <div class="facilities">
            <h4>配套设施</h4>
            <el-tag
              v-for="f in detail.facilities"
              :key="f"
              class="facility-tag"
              effect="plain"
            >
              {{ f }}
            </el-tag>
          </div>
        </el-card>

        <!-- Lease History -->
        <el-card class="info-card">
          <template #header>
            <span class="card-title">租赁历史</span>
          </template>
          <el-table
            :data="detail.leaseHistory"
            stripe
            size="small"
          >
            <el-table-column
              prop="period"
              label="租期"
            />
            <el-table-column
              prop="tenant"
              label="租户"
            />
            <el-table-column
              label="单价 (元/m²/天)"
              width="140"
              align="right"
            >
              <template #default="{ row }">
                {{ row.price || '—' }}
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>

      <!-- Devices -->
      <el-col :span="8">
        <el-card>
          <template #header>
            <span class="card-title">关联设备</span>
          </template>
          <div class="device-list">
            <div
              v-for="device in detail.devices"
              :key="device.name"
              class="device-item"
            >
              <div class="device-info">
                <span class="device-name">{{ device.name }}</span>
                <span class="device-meta">{{ device.type }} · 上次巡检: {{ device.lastCheck }}</span>
              </div>
              <el-tag
                type="success"
                size="small"
              >
                {{ device.status }}
              </el-tag>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft } from '@element-plus/icons-vue'
import { roomDetail as detail } from '@/mock/asset'
</script>

<style lang="scss" scoped>
.header-row {
  display: flex;
  align-items: center;
  gap: $spacing-md;

  .status-tag {
    margin-left: auto;
  }
}

.info-card {
  margin-bottom: $spacing-md;
}

.card-title {
  font-size: $font-size-lg;
  font-weight: 600;
}

.facilities {
  margin-top: $spacing-lg;

  h4 {
    margin-bottom: $spacing-sm;
    color: $text-primary;
  }

  .facility-tag {
    margin-right: $spacing-sm;
    margin-bottom: $spacing-sm;
  }
}

.device-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.device-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  background: $bg-color;
  border-radius: $radius-btn;
}

.device-info {
  display: flex;
  flex-direction: column;
  gap: 4px;

  .device-name {
    font-size: $font-size-base;
    color: $text-primary;
  }

  .device-meta {
    font-size: $font-size-sm;
    color: $text-secondary;
  }
}
</style>
