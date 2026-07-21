import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import AppLayout from '@/components/layout/AppLayout.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: AppLayout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '工作台' },
      },
      // 资产管理
      {
        path: 'asset/overview',
        name: 'AssetOverview',
        component: () => import('@/views/asset/Overview.vue'),
        meta: { title: '资产总览' },
      },
      {
        path: 'asset/rooms',
        name: 'AssetRooms',
        component: () => import('@/views/asset/Rooms.vue'),
        meta: { title: '房间管理' },
      },
      {
        path: 'asset/rooms/:id',
        name: 'AssetRoomDetail',
        component: () => import('@/views/asset/RoomDetail.vue'),
        meta: { title: '房间详情' },
      },
      // 租赁管理
      {
        path: 'lease/tenants',
        name: 'LeaseTenants',
        component: () => import('@/views/lease/Tenants.vue'),
        meta: { title: '租户管理' },
      },
      {
        path: 'lease/contracts',
        name: 'LeaseContracts',
        component: () => import('@/views/lease/Contracts.vue'),
        meta: { title: '合同管理' },
      },
      {
        path: 'lease/bills',
        name: 'LeaseBills',
        component: () => import('@/views/lease/Bills.vue'),
        meta: { title: '账单管理' },
      },
      // 物业运营
      {
        path: 'property/workorders',
        name: 'PropertyWorkorders',
        component: () => import('@/views/property/Workorders.vue'),
        meta: { title: '工单管理' },
      },
      {
        path: 'property/inspection',
        name: 'PropertyInspection',
        component: () => import('@/views/property/Inspection.vue'),
        meta: { title: '设备巡检' },
      },
      {
        path: 'property/energy',
        name: 'PropertyEnergy',
        component: () => import('@/views/property/Energy.vue'),
        meta: { title: '能耗管理' },
      },
      // 智慧通行
      {
        path: 'access/guard',
        name: 'AccessGuard',
        component: () => import('@/views/access/Guard.vue'),
        meta: { title: '门禁管理' },
      },
      {
        path: 'access/visitors',
        name: 'AccessVisitors',
        component: () => import('@/views/access/Visitors.vue'),
        meta: { title: '访客管理' },
      },
      {
        path: 'access/parking',
        name: 'AccessParking',
        component: () => import('@/views/access/Parking.vue'),
        meta: { title: '停车管理' },
      },
      // 企业服务
      {
        path: 'service/meeting',
        name: 'ServiceMeeting',
        component: () => import('@/views/service/Meeting.vue'),
        meta: { title: '会议室预约' },
      },
      {
        path: 'service/directory',
        name: 'ServiceDirectory',
        component: () => import('@/views/service/Directory.vue'),
        meta: { title: '企业通讯录' },
      },
      {
        path: 'service/requests',
        name: 'ServiceRequests',
        component: () => import('@/views/service/Requests.vue'),
        meta: { title: '服务工单' },
      },
      // 招商引进
      {
        path: 'investment/leads',
        name: 'InvestLeads',
        component: () => import('@/views/investment/Leads.vue'),
        meta: { title: '招商线索' },
      },
      {
        path: 'investment/customers',
        name: 'InvestCustomers',
        component: () => import('@/views/investment/Customers.vue'),
        meta: { title: '客户管理' },
      },
      {
        path: 'investment/projects',
        name: 'InvestProjects',
        component: () => import('@/views/investment/Projects.vue'),
        meta: { title: '招商项目' },
      },
      {
        path: 'investment/agency',
        name: 'InvestAgency',
        component: () => import('@/views/investment/Agency.vue'),
        meta: { title: '招商代办' },
      },
      {
        path: 'investment/settlement',
        name: 'InvestSettlement',
        component: () => import('@/views/investment/Settlement.vue'),
        meta: { title: '项目入驻' },
      },
      {
        path: 'investment/decoration',
        name: 'InvestDecoration',
        component: () => import('@/views/investment/Decoration.vue'),
        meta: { title: '装修审批' },
      },
      {
        path: 'investment/tax',
        name: 'InvestTax',
        component: () => import('@/views/investment/Tax.vue'),
        meta: { title: '税收管理' },
      },
      // 空间管理
      {
        path: 'space/list',
        name: 'SpaceList',
        component: () => import('@/views/space/Spaces.vue'),
        meta: { title: '空间管理' },
      },
      {
        path: 'space/visualization',
        name: 'SpaceVisualization',
        component: () => import('@/views/space/Visualization.vue'),
        meta: { title: '3D 可视化' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
