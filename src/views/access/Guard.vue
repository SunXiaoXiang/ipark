<template>
  <div class="page-container">
    <div class="page-header">
      <h2>门禁管理</h2>
      <p>管理门禁设备与通行记录</p>
    </div>

    <el-row :gutter="16">
      <!-- Guard Points -->
      <el-col :span="10">
        <el-card>
          <template #header>
            <span class="card-title">门禁点</span>
          </template>
          <div class="guard-list">
            <div
              v-for="point in guardPoints"
              :key="point.id"
              class="guard-item"
            >
              <div class="guard-info">
                <span class="guard-name">{{ point.name }}</span>
                <span class="guard-meta">{{ point.location }} · {{ point.type }}</span>
              </div>
              <div class="guard-right">
                <span class="guard-pass">今日 {{ point.todayPass }} 次</span>
                <el-tag
                  :type="point.status === 'online' ? 'success' : 'danger'"
                  size="small"
                >
                  {{ point.status === 'online' ? '在线' : '离线' }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- Pass Records -->
      <el-col :span="14">
        <el-card>
          <template #header>
            <span class="card-title">最新通行记录</span>
          </template>
          <el-table
            :data="passRecords"
            stripe
            size="small"
          >
            <el-table-column
              prop="name"
              label="姓名"
              width="110"
            />
            <el-table-column
              prop="company"
              label="企业"
              min-width="130"
            />
            <el-table-column
              prop="location"
              label="门禁点"
              width="110"
            />
            <el-table-column
              label="方向"
              width="70"
              align="center"
            >
              <template #default="{ row }">
                <el-tag
                  :type="row.direction === 'in' ? 'success' : 'info'"
                  size="small"
                  effect="plain"
                >
                  {{ row.direction === 'in' ? '进入' : '离开' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column
              prop="method"
              label="方式"
              width="90"
            />
            <el-table-column
              prop="time"
              label="时间"
              width="150"
            />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { guardPoints, passRecords } from '@/mock/access'
</script>

<style lang="scss" scoped>
.card-title {
  font-size: $font-size-lg;
  font-weight: 600;
}

.guard-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.guard-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  background: $bg-color;
  border-radius: $radius-btn;
}

.guard-info {
  display: flex;
  flex-direction: column;
  gap: 4px;

  .guard-name {
    font-weight: 500;
    color: $text-primary;
  }

  .guard-meta {
    font-size: $font-size-sm;
    color: $text-secondary;
  }
}

.guard-right {
  display: flex;
  align-items: center;
  gap: $spacing-sm;

  .guard-pass {
    font-size: $font-size-sm;
    color: $text-regular;
  }
}
</style>
