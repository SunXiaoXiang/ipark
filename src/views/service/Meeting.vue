<template>
  <div class="page-container">
    <div class="page-header">
      <h2>会议室预约</h2>
      <p>管理园区共享会议室</p>
    </div>

    <!-- Meeting Rooms -->
    <el-row
      :gutter="16"
      class="rooms-row"
    >
      <el-col
        v-for="room in meetingRooms"
        :key="room.id"
        :span="8"
      >
        <el-card
          class="room-card"
          shadow="hover"
        >
          <div class="room-header">
            <h3>{{ room.name }}</h3>
            <el-tag
              :type="roomStatusMap[room.status]"
              size="small"
            >
              {{ roomStatusLabel[room.status] }}
            </el-tag>
          </div>
          <p class="room-location">
            {{ room.location }} · 容纳 {{ room.capacity }} 人
          </p>
          <div class="room-facilities">
            <el-tag
              v-for="f in room.facilities"
              :key="f"
              size="small"
              effect="plain"
              type="info"
            >
              {{ f }}
            </el-tag>
          </div>
          <p
            v-if="room.currentBooking"
            class="room-booking"
          >
            当前: {{ room.currentBooking }}
          </p>
          <el-button
            type="primary"
            size="small"
            :disabled="room.status === 'in-use'"
            class="book-btn"
          >
            预约
          </el-button>
        </el-card>
      </el-col>
    </el-row>

    <!-- Bookings -->
    <el-card>
      <template #header>
        <span class="card-title">预约记录</span>
      </template>
      <el-table
        :data="bookings"
        stripe
      >
        <el-table-column
          prop="room"
          label="会议室"
          width="100"
        />
        <el-table-column
          prop="topic"
          label="会议主题"
          min-width="150"
        />
        <el-table-column
          prop="company"
          label="预约企业"
          width="150"
        />
        <el-table-column
          prop="organizer"
          label="组织者"
          width="90"
        />
        <el-table-column
          prop="date"
          label="日期"
          width="110"
        />
        <el-table-column
          prop="timeSlot"
          label="时间段"
          width="120"
        />
        <el-table-column
          prop="attendees"
          label="参会人数"
          width="90"
          align="center"
        />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { meetingRooms, bookings } from '@/mock/service'
import type { TagType } from '@/types/common'

const roomStatusMap: Record<string, TagType> = {
  available: 'success',
  'in-use': 'danger',
  reserved: 'warning',
}
const roomStatusLabel: Record<string, string> = {
  available: '空闲',
  'in-use': '使用中',
  reserved: '已预约',
}
</script>

<style lang="scss" scoped>
.rooms-row {
  margin-bottom: $spacing-lg;
}

.room-card {
  .room-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: $spacing-sm;

    h3 {
      font-size: $font-size-lg;
      font-weight: 600;
    }
  }

  .room-location {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-bottom: $spacing-sm;
  }

  .room-facilities {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-bottom: $spacing-sm;
  }

  .room-booking {
    font-size: $font-size-sm;
    color: $warning-color;
    margin-bottom: $spacing-sm;
  }

  .book-btn {
    width: 100%;
  }
}

.card-title {
  font-size: $font-size-lg;
  font-weight: 600;
}
</style>
