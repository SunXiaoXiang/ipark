<template>
  <aside
    class="sidebar"
    :class="{ collapsed }"
  >
    <div class="logo">
      <img
        src="@/assets/logo.svg"
        alt="iPark"
        class="logo-img"
      >
      <span
        v-show="!collapsed"
        class="logo-text"
      >iPark</span>
    </div>
    <el-scrollbar>
      <el-menu
        :default-active="activeMenu"
        :collapse="collapsed"
        :collapse-transition="false"
        router
        background-color="#1d2939"
        text-color="#98a2b3"
        active-text-color="#ffffff"
      >
        <el-menu-item index="/dashboard">
          <el-icon><Odometer /></el-icon>
          <template #title>
            工作台
          </template>
        </el-menu-item>

        <el-sub-menu index="/asset">
          <template #title>
            <el-icon><OfficeBuilding /></el-icon>
            <span>资产管理</span>
          </template>
          <el-menu-item index="/asset/overview">
            资产总览
          </el-menu-item>
          <el-menu-item index="/asset/rooms">
            房间管理
          </el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/lease">
          <template #title>
            <el-icon><Document /></el-icon>
            <span>租赁管理</span>
          </template>
          <el-menu-item index="/lease/tenants">
            租户管理
          </el-menu-item>
          <el-menu-item index="/lease/contracts">
            合同管理
          </el-menu-item>
          <el-menu-item index="/lease/bills">
            账单管理
          </el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/property">
          <template #title>
            <el-icon><SetUp /></el-icon>
            <span>物业运营</span>
          </template>
          <el-menu-item index="/property/workorders">
            工单管理
          </el-menu-item>
          <el-menu-item index="/property/inspection">
            设备巡检
          </el-menu-item>
          <el-menu-item index="/property/energy">
            能耗管理
          </el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/access">
          <template #title>
            <el-icon><Lock /></el-icon>
            <span>智慧通行</span>
          </template>
          <el-menu-item index="/access/guard">
            门禁管理
          </el-menu-item>
          <el-menu-item index="/access/visitors">
            访客管理
          </el-menu-item>
          <el-menu-item index="/access/parking">
            停车管理
          </el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/service">
          <template #title>
            <el-icon><Service /></el-icon>
            <span>企业服务</span>
          </template>
          <el-menu-item index="/service/meeting">
            会议室预约
          </el-menu-item>
          <el-menu-item index="/service/directory">
            企业通讯录
          </el-menu-item>
          <el-menu-item index="/service/requests">
            服务工单
          </el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/investment">
          <template #title>
            <el-icon><Promotion /></el-icon>
            <span>招商引进</span>
          </template>
          <el-menu-item index="/investment/leads">
            招商线索
          </el-menu-item>
          <el-menu-item index="/investment/customers">
            客户管理
          </el-menu-item>
          <el-menu-item index="/investment/projects">
            招商项目
          </el-menu-item>
          <el-menu-item index="/investment/agency">
            招商代办
          </el-menu-item>
          <el-menu-item index="/investment/settlement">
            项目入驻
          </el-menu-item>
          <el-menu-item index="/investment/decoration">
            装修审批
          </el-menu-item>
          <el-menu-item index="/investment/tax">
            税收管理
          </el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/space">
          <template #title>
            <el-icon><Place /></el-icon>
            <span>空间管理</span>
          </template>
          <el-menu-item index="/space/list">
            空间管理
          </el-menu-item>
          <el-menu-item index="/space/visualization">
            3D 可视化
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-scrollbar>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  Odometer,
  OfficeBuilding,
  Document,
  SetUp,
  Lock,
  Service,
  Promotion,
  Place,
} from '@element-plus/icons-vue'

defineProps<{
  collapsed: boolean
}>()

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<style lang="scss" scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: $sidebar-width;
  background-color: $sidebar-bg;
  transition: width 0.3s ease;
  z-index: 100;
  display: flex;
  flex-direction: column;

  &.collapsed {
    width: $sidebar-collapsed-width;
  }
}

.logo {
  height: $header-height;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  .logo-img {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
  }

  .logo-text {
    margin-left: 10px;
    font-size: 20px;
    font-weight: 700;
    color: #fff;
    white-space: nowrap;
  }
}

.el-scrollbar {
  flex: 1;
}

:deep(.el-menu) {
  border-right: none;

  .el-menu-item,
  .el-sub-menu__title {
    height: 48px;
    line-height: 48px;

    &:hover {
      background-color: rgba(255, 255, 255, 0.06);
    }
  }

  .el-menu-item.is-active {
    background-color: $primary-color;
    border-radius: 6px;
    margin: 4px 8px;
    width: calc(100% - 16px);
  }

  .el-sub-menu .el-menu-item {
    min-width: auto;
    padding-left: 52px !important;
  }
}
</style>
