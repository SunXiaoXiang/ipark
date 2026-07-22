<template>
  <header class="header">
    <div class="header-left">
      <el-icon
        class="collapse-btn"
        @click="$emit('toggle-sidebar')"
      >
        <Fold v-if="!collapsed" />
        <Expand v-else />
      </el-icon>
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/dashboard' }">
          首页
        </el-breadcrumb-item>
        <el-breadcrumb-item
          v-for="item in breadcrumbs"
          :key="item.path"
        >
          {{ item.title }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="header-right">
      <el-badge
        :value="3"
        :max="99"
        class="notification-badge"
      >
        <el-icon class="header-icon">
          <Bell />
        </el-icon>
      </el-badge>
      <el-dropdown trigger="click">
        <div class="user-info">
          <el-avatar
            :size="32"
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
          />
          <span class="user-name">管理员</span>
          <el-icon><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>个人中心</el-dropdown-item>
            <el-dropdown-item>系统设置</el-dropdown-item>
            <el-dropdown-item divided>
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Fold, Expand, Bell, ArrowDown } from '@element-plus/icons-vue'

defineProps<{
  collapsed: boolean
}>()

defineEmits(['toggle-sidebar'])

const route = useRoute()

const menuMap: Record<string, string> = {
  '/dashboard': '工作台',
  '/asset/overview': '资产总览',
  '/asset/rooms': '房间管理',
  '/lease/tenants': '租户管理',
  '/lease/contracts': '合同管理',
  '/lease/bills': '账单管理',
  '/property/workorders': '工单管理',
  '/property/inspection': '设备巡检',
  '/property/energy': '能耗管理',
  '/access/guard': '门禁管理',
  '/access/visitors': '访客管理',
  '/access/parking': '停车管理',
  '/service/meeting': '会议室预约',
  '/service/directory': '企业通讯录',
  '/service/requests': '服务工单',
  '/investment/leads': '招商线索',
  '/investment/customers': '客户管理',
  '/investment/projects': '招商项目',
  '/investment/agency': '招商代办',
  '/investment/settlement': '项目入驻',
  '/investment/decoration': '装修审批',
  '/investment/tax': '税收管理',
  '/space/list': '空间管理',
  '/space/visualization': '3D 可视化',
}

const breadcrumbs = computed(() => {
  const path = route.path
  if (path === '/dashboard') return []
  const title = menuMap[path] || ''
  return title ? [{ path, title }] : []
})
</script>

<style lang="scss" scoped>
.header {
  height: $header-height;
  background: $bg-white;
  border-bottom: 1px solid $border-color;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 $spacing-lg;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: $spacing-md;
}

.collapse-btn {
  font-size: 20px;
  cursor: pointer;
  color: $text-regular;
  transition: color 0.2s;

  &:hover {
    color: $primary-color;
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: $spacing-lg;
}

.header-icon {
  font-size: 20px;
  cursor: pointer;
  color: $text-regular;

  &:hover {
    color: $primary-color;
  }
}

.notification-badge {
  line-height: 1;
}

.user-info {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: $radius-btn;
  transition: background-color 0.2s;

  &:hover {
    background-color: $bg-color;
  }

  .user-name {
    font-size: $font-size-base;
    color: $text-primary;
  }
}
</style>
