// Property operations mock data
export interface Workorder {
  id: string
  title: string
  type: 'repair' | 'complaint' | 'suggestion' | 'consultation'
  location: string
  reporter: string
  createTime: string
  status: 'pending' | 'processing' | 'completed'
  priority: 'high' | 'medium' | 'low'
  handler?: string
}

export interface InspectionPlan {
  id: string
  name: string
  area: string
  frequency: string
  nextDate: string
  inspector: string
  status: 'normal' | 'overdue'
  items: number
}

export const workorders: Workorder[] = [
  { id: 'WO-20260721-001', title: 'A栋3层走廊灯不亮', type: 'repair', location: 'A栋3层走廊', reporter: '张明', createTime: '2026-07-21 09:30', status: 'pending', priority: 'medium' },
  { id: 'WO-20260721-002', title: 'B栋电梯异响', type: 'repair', location: 'B栋1号电梯', reporter: '李华', createTime: '2026-07-21 08:15', status: 'processing', priority: 'high', handler: '王维修' },
  { id: 'WO-20260720-003', title: 'C栋大厅空调温度过低', type: 'complaint', location: 'C栋1层大厅', reporter: '赵磊', createTime: '2026-07-20 14:20', status: 'processing', priority: 'medium', handler: '刘工程' },
  { id: 'WO-20260720-004', title: '建议增加D栋停车位', type: 'suggestion', location: 'D栋地下车库', reporter: '吴芳', createTime: '2026-07-20 11:00', status: 'completed', priority: 'low', handler: '管理处' },
  { id: 'WO-20260719-005', title: 'E栋5层卫生间漏水', type: 'repair', location: 'E栋5层男卫', reporter: '周杰', createTime: '2026-07-19 16:45', status: 'processing', priority: 'high', handler: '王维修' },
  { id: 'WO-20260719-006', title: '咨询园区快递收发点位置', type: 'consultation', location: '—', reporter: '陈丽', createTime: '2026-07-19 10:30', status: 'completed', priority: 'low', handler: '前台' },
  { id: 'WO-20260718-007', title: 'A栋门禁刷卡无反应', type: 'repair', location: 'A栋1层正门', reporter: '孙涛', createTime: '2026-07-18 09:00', status: 'completed', priority: 'high', handler: '张电工' },
  { id: 'WO-20260718-008', title: '投诉B栋施工噪音', type: 'complaint', location: 'B栋4层', reporter: '刘洋', createTime: '2026-07-18 15:30', status: 'pending', priority: 'medium' },
]

export const inspectionPlans: InspectionPlan[] = [
  { id: 'INS-001', name: 'A栋消防设施月检', area: 'A栋全部楼层', frequency: '每月', nextDate: '2026-07-25', inspector: '王安全', status: 'normal', items: 45 },
  { id: 'INS-002', name: 'B栋电梯周检', area: 'B栋电梯间', frequency: '每周', nextDate: '2026-07-22', inspector: '李电梯', status: 'normal', items: 12 },
  { id: 'INS-003', name: 'C栋空调系统巡检', area: 'C栋机房', frequency: '每两周', nextDate: '2026-07-28', inspector: '刘暖通', status: 'normal', items: 20 },
  { id: 'INS-004', name: 'D栋电气安全巡检', area: 'D栋配电房', frequency: '每月', nextDate: '2026-07-15', inspector: '张电工', status: 'overdue', items: 30 },
  { id: 'INS-005', name: '园区给排水巡检', area: '全园区', frequency: '每周', nextDate: '2026-07-23', inspector: '赵水工', status: 'normal', items: 18 },
]

export const energyData = {
  electricity: [
    { month: '1月', value: 42000 },
    { month: '2月', value: 38000 },
    { month: '3月', value: 41000 },
    { month: '4月', value: 45000 },
    { month: '5月', value: 52000 },
    { month: '6月', value: 58000 },
    { month: '7月', value: 62000 },
  ],
  water: [
    { month: '1月', value: 3200 },
    { month: '2月', value: 2800 },
    { month: '3月', value: 3100 },
    { month: '4月', value: 3500 },
    { month: '5月', value: 3800 },
    { month: '6月', value: 4200 },
    { month: '7月', value: 4500 },
  ],
  gas: [
    { month: '1月', value: 1800 },
    { month: '2月', value: 1600 },
    { month: '3月', value: 1500 },
    { month: '4月', value: 1200 },
    { month: '5月', value: 1000 },
    { month: '6月', value: 900 },
    { month: '7月', value: 850 },
  ],
  summary: {
    electricityTotal: 62000,
    waterTotal: 4500,
    gasTotal: 850,
    electricityCost: 52700,
    waterCost: 18000,
    gasCost: 3400,
  },
}
