<template>
  <div class="page-container">
    <!-- 统计卡片 -->
    <el-row
      :gutter="16"
      class="mb-16"
    >
      <el-col
        v-for="item in statCards"
        :key="item.label"
        :span="4"
      >
        <div class="stat-card">
          <div class="stat-value">
            {{ item.value }}
          </div>
          <div class="stat-label">
            {{ item.label }}
          </div>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="16">
      <!-- 空间树 -->
      <el-col :span="8">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span>空间结构树</span>
            </div>
          </template>
          <el-input
            v-model="filterText"
            placeholder="搜索空间"
            class="mb-12"
            clearable
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <el-tree
            ref="treeRef"
            :data="spaceTree"
            :props="{ label: 'name', children: 'children' }"
            node-key="id"
            default-expand-all
            :filter-node-method="filterNode"
            highlight-current
            @node-click="handleNodeClick"
          >
            <template #default="{ data }">
              <span class="tree-node">
                <el-icon
                  class="node-icon"
                  :style="{ color: typeColor[data.type] }"
                >
                  <component :is="typeIcon[data.type]" />
                </el-icon>
                <span>{{ data.name }}</span>
              </span>
            </template>
          </el-tree>
        </el-card>
      </el-col>

      <!-- 详情 -->
      <el-col :span="16">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span>{{ selectedNode ? selectedNode.name : '空间详情' }}</span>
              <el-tag
                v-if="selectedNode"
                size="small"
                type="info"
              >
                {{ typeName[selectedNode.type] }}
              </el-tag>
            </div>
          </template>
          <div v-if="selectedNode">
            <el-descriptions
              :column="2"
              border
            >
              <el-descriptions-item label="空间名称">
                {{ selectedNode.name }}
              </el-descriptions-item>
              <el-descriptions-item label="类型">
                {{ typeName[selectedNode.type] }}
              </el-descriptions-item>
              <el-descriptions-item
                v-for="(val, key) in selectedNode.meta"
                :key="key"
                :label="metaLabel[key as string] || key"
              >
                {{ val }}
              </el-descriptions-item>
            </el-descriptions>

            <!-- 子空间 -->
            <div
              v-if="selectedNode.children?.length"
              class="mt-16"
            >
              <div class="section-title">
                下级空间
              </div>
              <el-row :gutter="12">
                <el-col
                  v-for="child in selectedNode.children"
                  :key="child.id"
                  :span="8"
                  class="mb-12"
                >
                  <div
                    class="child-card"
                    @click="handleNodeClick(child)"
                  >
                    <el-icon :style="{ color: typeColor[child.type] }">
                      <component :is="typeIcon[child.type]" />
                    </el-icon>
                    <span>{{ child.name }}</span>
                  </div>
                </el-col>
              </el-row>
            </div>
          </div>
          <el-empty
            v-else
            description="请在左侧选择一个空间节点"
            :image-size="80"
          />
        </el-card>

        <!-- 设备列表 -->
        <el-card
          shadow="never"
          class="mt-16"
        >
          <template #header>
            <div class="card-header">
              <span>空间内设备</span>
              <el-tag size="small">
                {{ devices.length }} 台
              </el-tag>
            </div>
          </template>
          <el-table
            :data="devices"
            stripe
          >
            <el-table-column
              prop="id"
              label="设备编号"
              width="100"
            />
            <el-table-column
              prop="name"
              label="设备名称"
              min-width="140"
            />
            <el-table-column
              prop="type"
              label="类型"
              width="100"
            />
            <el-table-column
              prop="location"
              label="位置"
              width="100"
            />
            <el-table-column
              prop="status"
              label="状态"
              width="90"
            >
              <template #default="{ row }">
                <el-tag
                  :type="deviceStatusType[row.status]"
                  size="small"
                >
                  {{ deviceStatusText[row.status] }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column
              prop="lastCheck"
              label="最近巡检"
              width="110"
            />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { spaceTree, spaceStats, devices, type SpaceNode } from '@/mock/space'
import type { TagType } from '@/types/common'

const filterText = ref('')
const treeRef = ref()
const selectedNode = ref<SpaceNode | null>(null)

watch(filterText, (val) => {
  treeRef.value?.filter(val)
})

const filterNode = (value: string, data: { name?: string }) => {
  if (!value) return true
  return String(data.name).includes(value)
}

const handleNodeClick = (data: SpaceNode) => {
  selectedNode.value = data
}

const statCards = [
  { label: '总建筑面积', value: `${(spaceStats.totalArea / 10000).toFixed(1)}万m²` },
  { label: '已用面积', value: `${(spaceStats.usedArea / 10000).toFixed(1)}万m²` },
  { label: '楼栋数', value: spaceStats.buildings },
  { label: '楼层数', value: spaceStats.floors },
  { label: '房间数', value: spaceStats.rooms },
  { label: '设备数', value: spaceStats.devices },
]

const typeIcon: Record<string, string> = {
  park: 'OfficeBuilding',
  building: 'School',
  floor: 'Grid',
  room: 'House',
  device: 'Monitor',
}

const typeColor: Record<string, string> = {
  park: '#2563eb',
  building: '#7c3aed',
  floor: '#0891b2',
  room: '#059669',
  device: '#dc2626',
}

const typeName: Record<string, string> = {
  park: '园区',
  building: '楼栋',
  floor: '楼层',
  room: '房间',
  device: '设备',
}

const metaLabel: Record<string, string> = {
  floors: '楼层数',
  area: '面积',
  height: '高度',
  rooms: '房间数',
}

const deviceStatusType: Record<string, TagType> = { online: 'success', offline: 'info', warning: 'warning' }
const deviceStatusText: Record<string, string> = { online: '在线', offline: '离线', warning: '告警' }
</script>

<style scoped lang="scss">
.tree-node {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.child-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border: 1px solid var(--border-light);
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.2s;

  &:hover {
    border-color: var(--primary);
    background: var(--primary-light);
  }
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 12px;
}
</style>
