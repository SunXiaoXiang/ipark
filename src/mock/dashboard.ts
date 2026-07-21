// Dashboard mock data
export const dashboardStats = {
  occupancyRate: 87.5,
  monthlyRevenue: 1256800,
  pendingWorkorders: 12,
  todayVisitors: 46,
}

export const occupancyTrend = [
  { month: '1月', rate: 82 },
  { month: '2月', rate: 83 },
  { month: '3月', rate: 85 },
  { month: '4月', rate: 84 },
  { month: '5月', rate: 86 },
  { month: '6月', rate: 87 },
  { month: '7月', rate: 87.5 },
  { month: '8月', rate: 88 },
  { month: '9月', rate: 89 },
  { month: '10月', rate: 88.5 },
  { month: '11月', rate: 87 },
  { month: '12月', rate: 87.5 },
]

export const revenueComposition = [
  { name: '办公租金', value: 685000 },
  { name: '商业租金', value: 328000 },
  { name: '物业费', value: 156800 },
  { name: '停车费', value: 52000 },
  { name: '其他收入', value: 35000 },
]

export const workorderStats = [
  { type: '报修', count: 45 },
  { type: '投诉', count: 12 },
  { type: '建议', count: 8 },
  { type: '咨询', count: 23 },
  { type: '其他', count: 5 },
]

export const todoList = [
  { id: 1, title: '审批A栋302室续租合同', type: '合同', priority: 'high', time: '10分钟前' },
  { id: 2, title: '处理B栋电梯报修工单', type: '工单', priority: 'high', time: '30分钟前' },
  { id: 3, title: '确认C栋访客预约', type: '访客', priority: 'medium', time: '1小时前' },
  { id: 4, title: '审核本月物业费账单', type: '账单', priority: 'medium', time: '2小时前' },
  { id: 5, title: '安排下周设备巡检计划', type: '巡检', priority: 'low', time: '3小时前' },
]

export const announcements = [
  { id: 1, title: '关于园区消防演练的通知', date: '2026-07-20', tag: '重要' },
  { id: 2, title: '夏季空调使用注意事项', date: '2026-07-18', tag: '通知' },
  { id: 3, title: '园区绿化带修剪公告', date: '2026-07-15', tag: '公告' },
  { id: 4, title: '新增地下停车场B区开放通知', date: '2026-07-12', tag: '通知' },
]
