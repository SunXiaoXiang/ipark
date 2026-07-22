<template>
  <div class="page-container">
    <div class="page-header">
      <h2>房间管理</h2>
      <p>管理园区所有房间资源</p>
    </div>

    <el-card>
      <!-- Filters -->
      <div class="filter-bar">
        <el-select
          v-model="filterBuilding"
          placeholder="选择楼栋"
          clearable
          style="width: 150px"
        >
          <el-option
            label="A栋"
            value="A栋"
          />
          <el-option
            label="B栋"
            value="B栋"
          />
          <el-option
            label="C栋"
            value="C栋"
          />
          <el-option
            label="D栋"
            value="D栋"
          />
          <el-option
            label="E栋"
            value="E栋"
          />
        </el-select>
        <el-select
          v-model="filterStatus"
          placeholder="房间状态"
          clearable
          style="width: 130px"
        >
          <el-option
            label="已租"
            value="rented"
          />
          <el-option
            label="空置"
            value="vacant"
          />
          <el-option
            label="装修中"
            value="renovating"
          />
        </el-select>
        <el-select
          v-model="filterType"
          placeholder="房间类型"
          clearable
          style="width: 130px"
        >
          <el-option
            label="办公"
            value="office"
          />
          <el-option
            label="商业"
            value="commercial"
          />
        </el-select>
        <el-input
          v-model="searchText"
          placeholder="搜索房间号/租户"
          clearable
          style="width: 200px"
          :prefix-icon="Search"
        />
      </div>

      <!-- Table -->
      <el-table
        :data="filteredRooms"
        stripe
      >
        <el-table-column
          prop="id"
          label="房间编号"
          width="110"
        />
        <el-table-column
          prop="building"
          label="楼栋"
          width="80"
        />
        <el-table-column
          prop="floor"
          label="楼层"
          width="70"
          align="center"
        />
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
          label="类型"
          width="80"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              size="small"
              :type="row.type === 'office' ? 'primary' : 'warning'"
              effect="plain"
            >
              {{ row.type === 'office' ? '办公' : '商业' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          label="单价 (元/m²/天)"
          width="130"
          align="right"
        >
          <template #default="{ row }">
            {{ row.price.toFixed(1) }}
          </template>
        </el-table-column>
        <el-table-column
          label="状态"
          width="100"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              :type="statusMap[row.status].type"
              size="small"
            >
              {{ statusMap[row.status].label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="tenant"
          label="当前租户"
          min-width="160"
        >
          <template #default="{ row }">
            <span v-if="row.tenant">{{ row.tenant }}</span>
            <span
              v-else
              class="text-muted"
            >—</span>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="100"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              type="primary"
              link
              size="small"
              @click="goDetail(row.id)"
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
import { useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import { rooms } from '@/mock/asset'
import type { TagType } from '@/types/common'

const router = useRouter()

const filterBuilding = ref('')
const filterStatus = ref('')
const filterType = ref('')
const searchText = ref('')

const statusMap: Record<string, { label: string; type: TagType }> = {
  rented: { label: '已租', type: 'success' },
  vacant: { label: '空置', type: 'info' },
  renovating: { label: '装修中', type: 'warning' },
}

const filteredRooms = computed(() => {
  return rooms.filter((room) => {
    if (filterBuilding.value && room.building !== filterBuilding.value) return false
    if (filterStatus.value && room.status !== filterStatus.value) return false
    if (filterType.value && room.type !== filterType.value) return false
    if (searchText.value) {
      const s = searchText.value.toLowerCase()
      return (
        room.id.toLowerCase().includes(s) ||
        (room.tenant && room.tenant.toLowerCase().includes(s))
      )
    }
    return true
  })
})

function goDetail(id: string) {
  router.push(`/asset/rooms/${id}`)
}
</script>

<style lang="scss" scoped>
.filter-bar {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
}

.text-muted {
  color: $text-secondary;
}
</style>
