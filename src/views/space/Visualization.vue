<template>
  <div class="page-container visualization-page">
    <el-row :gutter="16">
      <!-- 3D 场景 -->
      <el-col :span="18">
        <el-card
          shadow="never"
          class="scene-card"
        >
          <template #header>
            <div class="card-header">
              <span>园区 3D 数字孪生</span>
              <div class="layer-switches">
                <el-checkbox v-model="layers.people">
                  人员
                </el-checkbox>
                <el-checkbox v-model="layers.cars">
                  车辆
                </el-checkbox>
                <el-checkbox v-model="layers.flow">
                  动线
                </el-checkbox>
                <el-checkbox v-model="layers.devices">
                  设备
                </el-checkbox>
              </div>
            </div>
          </template>
          <div class="scene-wrapper">
            <ParkScene
              :show-people="layers.people"
              :show-cars="layers.cars"
              :show-flow="layers.flow"
              :show-devices="layers.devices"
              :selected-building="selectedBuilding"
              :explode="explodePercent / 100"
              :section="sectionEnabled ? sectionPos : null"
              @select="handleSelect"
            />
            <!-- 视图控制 -->
            <div class="view-controls">
              <div class="control-row">
                <span class="control-label">楼层爆炸</span>
                <el-slider
                  v-model="explodePercent"
                  :min="0"
                  :max="100"
                  :show-tooltip="false"
                  class="control-slider"
                />
                <span class="control-value">{{ explodePercent }}%</span>
              </div>
              <div class="control-row">
                <span class="control-label">剖切</span>
                <el-switch
                  v-model="sectionEnabled"
                  size="small"
                />
                <el-slider
                  v-model="sectionPos"
                  :min="-40"
                  :max="40"
                  :disabled="!sectionEnabled"
                  :show-tooltip="false"
                  class="control-slider"
                />
              </div>
            </div>
            <!-- 图例 -->
            <div class="legend">
              <div class="legend-item">
                <span
                  class="dot"
                  style="background:#38bdf8"
                />人员
              </div>
              <div class="legend-item">
                <span
                  class="dot"
                  style="background:#f97316"
                />车辆
              </div>
              <div class="legend-item">
                <span
                  class="dot"
                  style="background:#ef4444"
                />设备
              </div>
              <div class="legend-item">
                <span
                  class="dot"
                  style="background:#2563eb"
                />动线
              </div>
            </div>
            <!-- 选中信息 -->
            <transition name="el-fade-in">
              <div
                v-if="selectedInfo"
                class="selected-panel"
              >
                <div class="selected-title">
                  <el-tag
                    size="small"
                    :type="selectTagType"
                  >
                    {{ selectedInfo.typeName }}
                  </el-tag>
                  <span>{{ selectedInfo.name }}</span>
                  <el-icon
                    class="close-btn"
                    @click="selectedInfo = null"
                  >
                    <Close />
                  </el-icon>
                </div>
                <div class="selected-desc">
                  {{ selectedInfo.desc }}
                </div>
              </div>
            </transition>
          </div>
        </el-card>
      </el-col>

      <!-- 右侧面板 -->
      <el-col :span="6">
        <!-- 实时数据 -->
        <el-card shadow="never">
          <template #header>
            <span>实时态势</span>
          </template>
          <div class="live-stats">
            <div class="live-item">
              <el-icon color="#38bdf8">
                <User />
              </el-icon>
              <div>
                <div class="live-value">
                  {{ spaceStats.onlinePeople }}
                </div>
                <div class="live-label">
                  在场人员
                </div>
              </div>
            </div>
            <div class="live-item">
              <el-icon color="#f97316">
                <Van />
              </el-icon>
              <div>
                <div class="live-value">
                  {{ spaceStats.parkedCars }}
                </div>
                <div class="live-label">
                  停放车辆
                </div>
              </div>
            </div>
            <div class="live-item">
              <el-icon color="#ef4444">
                <Monitor />
              </el-icon>
              <div>
                <div class="live-value">
                  {{ spaceStats.devices }}
                </div>
                <div class="live-label">
                  接入设备
                </div>
              </div>
            </div>
            <div class="live-item">
              <el-icon color="#10b981">
                <OfficeBuilding />
              </el-icon>
              <div>
                <div class="live-value">
                  {{ spaceStats.buildings }}
                </div>
                <div class="live-label">
                  楼栋总数
                </div>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 楼栋列表 -->
        <el-card
          shadow="never"
          class="mt-16"
        >
          <template #header>
            <span>楼栋列表</span>
          </template>
          <div
            v-for="b in sceneConfig.buildings"
            :key="b.id"
            class="building-item"
            :class="{ active: selectedBuilding === b.id }"
            @click="toggleBuilding(b.id)"
          >
            <span
              class="building-dot"
              :style="{ background: b.color }"
            />
            <div class="building-info">
              <div class="building-name">
                {{ b.name }}
              </div>
              <div class="building-meta">
                {{ b.floors }} 层
              </div>
            </div>
            <el-icon><ArrowRight /></el-icon>
          </div>
        </el-card>

        <!-- 空间利用率 -->
        <el-card
          shadow="never"
          class="mt-16"
        >
          <template #header>
            <span>空间利用率</span>
          </template>
          <div class="usage-bar">
            <div
              class="usage-fill"
              :style="{ width: usagePercent + '%' }"
            />
          </div>
          <div class="usage-text">
            已用 {{ (spaceStats.usedArea / 10000).toFixed(1) }}万m² / 总计 {{ (spaceStats.totalArea / 10000).toFixed(1) }}万m²
            <span class="usage-percent">{{ usagePercent }}%</span>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import ParkScene from '@/components/three/ParkScene.vue'
import { spaceStats, sceneConfig } from '@/mock/space'

const layers = reactive({
  people: true,
  cars: true,
  flow: true,
  devices: true,
})

const selectedBuilding = ref('')
const selectedInfo = ref<{ typeName: string; name: string; desc: string } | null>(null)

// 爆炸图 / 剖切图控制
const explodePercent = ref(0)
const sectionEnabled = ref(false)
const sectionPos = ref(0)

const usagePercent = computed(() => Math.round((spaceStats.usedArea / spaceStats.totalArea) * 100))

const selectTagType = computed(() => {
  const map: Record<string, string> = { 楼栋: 'primary', 人员: 'info', 车辆: 'warning', 设备: 'danger' }
  return (map[selectedInfo.value?.typeName || ''] || 'success') as 'primary' | 'success' | 'warning' | 'info' | 'danger'
})

const typeDesc: Record<string, string> = {
  building: '点击楼栋查看楼层与空间详情，可在右侧楼栋列表中切换高亮。',
  people: '实时定位人员，支持轨迹回放与电子围栏告警。',
  car: '车辆实时位置追踪，支持车牌识别与违停告警。',
  device: '设备运行状态监控，支持远程运维与告警推送。',
}

const typeNameMap: Record<string, string> = {
  building: '楼栋',
  people: '人员',
  car: '车辆',
  device: '设备',
}

function handleSelect(payload: { type: string; id: string; name: string }) {
  selectedInfo.value = {
    typeName: typeNameMap[payload.type] || payload.type,
    name: payload.name,
    desc: typeDesc[payload.type] || '',
  }
  if (payload.type === 'building') {
    selectedBuilding.value = payload.id
  }
}

function toggleBuilding(id: string) {
  selectedBuilding.value = selectedBuilding.value === id ? '' : id
}
</script>

<style scoped lang="scss">
.scene-card {
  :deep(.el-card__body) {
    padding: 0;
  }
}

.layer-switches {
  display: flex;
  gap: 4px;
}

.scene-wrapper {
  position: relative;
  height: 560px;
}

.view-controls {
  position: absolute;
  left: 12px;
  top: 12px;
  width: 260px;
  padding: 12px 14px;
  background: rgba(15, 23, 42, 0.85);
  border-radius: 10px;
  backdrop-filter: blur(4px);

  .control-row {
    display: flex;
    align-items: center;
    gap: 10px;

    & + .control-row {
      margin-top: 10px;
    }
  }

  .control-label {
    font-size: 12px;
    color: #cbd5e1;
    white-space: nowrap;
  }

  .control-value {
    font-size: 12px;
    color: #94a3b8;
    width: 38px;
    text-align: right;
    flex-shrink: 0;
  }

  .control-slider {
    flex: 1;

    :deep(.el-slider__runway) {
      background-color: rgba(255, 255, 255, 0.15);
    }
  }
}

.legend {
  position: absolute;
  left: 12px;
  bottom: 12px;
  display: flex;
  gap: 12px;
  padding: 8px 14px;
  background: rgba(15, 23, 42, 0.8);
  border-radius: 8px;
  font-size: 12px;
  color: #cbd5e1;

  .legend-item {
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
}

.selected-panel {
  position: absolute;
  right: 12px;
  top: 12px;
  width: 240px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);

  .selected-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 600;

    .close-btn {
      margin-left: auto;
      cursor: pointer;
      color: var(--text-secondary);

      &:hover {
        color: var(--text-primary);
      }
    }
  }

  .selected-desc {
    margin-top: 8px;
    font-size: 12px;
    color: var(--text-secondary);
    line-height: 1.6;
  }
}

.live-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.live-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: var(--bg-page);
  border-radius: 8px;

  .live-value {
    font-size: 20px;
    font-weight: 700;
    line-height: 1.2;
  }

  .live-label {
    font-size: 12px;
    color: var(--text-secondary);
  }
}

.building-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: var(--bg-page);
  }

  &.active {
    background: var(--primary-light);
  }

  .building-dot {
    width: 10px;
    height: 10px;
    border-radius: 3px;
    flex-shrink: 0;
  }

  .building-info {
    flex: 1;
  }

  .building-name {
    font-size: 13px;
    font-weight: 500;
  }

  .building-meta {
    font-size: 12px;
    color: var(--text-secondary);
  }
}

.usage-bar {
  height: 8px;
  background: var(--bg-page);
  border-radius: 4px;
  overflow: hidden;

  .usage-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--primary), #7c3aed);
    border-radius: 4px;
    transition: width 0.6s ease;
  }
}

.usage-text {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-secondary);

  .usage-percent {
    float: right;
    font-weight: 600;
    color: var(--primary);
  }
}
</style>
