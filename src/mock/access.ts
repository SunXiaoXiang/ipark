// Smart access mock data
export interface GuardPoint {
  id: string
  name: string
  location: string
  type: string
  status: 'online' | 'offline'
  todayPass: number
}

export interface PassRecord {
  id: string
  name: string
  company: string
  location: string
  direction: 'in' | 'out'
  method: string
  time: string
}

export interface Visitor {
  id: string
  name: string
  phone: string
  visitCompany: string
  visitPerson: string
  expectedTime: string
  status: 'pending' | 'approved' | 'checkedin' | 'completed'
  purpose: string
}

export interface ParkingRecord {
  id: string
  plate: string
  type: 'monthly' | 'temporary'
  owner?: string
  entryTime: string
  exitTime?: string
  fee?: number
  area: string
}

export const guardPoints: GuardPoint[] = [
  { id: 'G001', name: 'A栋正门', location: 'A栋1层', type: '人脸识别', status: 'online', todayPass: 356 },
  { id: 'G002', name: 'A栋侧门', location: 'A栋1层', type: '刷卡', status: 'online', todayPass: 128 },
  { id: 'G003', name: 'B栋正门', location: 'B栋1层', type: '人脸识别', status: 'online', todayPass: 245 },
  { id: 'G004', name: 'C栋正门', location: 'C栋1层', type: '人脸识别', status: 'online', todayPass: 412 },
  { id: 'G005', name: '地下车库入口', location: 'B1层', type: '车牌识别', status: 'online', todayPass: 189 },
  { id: 'G006', name: 'E栋后门', location: 'E栋1层', type: '刷卡', status: 'offline', todayPass: 0 },
]

export const passRecords: PassRecord[] = [
  { id: 'PR001', name: '张明', company: '深圳云智科技', location: 'A栋正门', direction: 'in', method: '人脸识别', time: '2026-07-21 09:02' },
  { id: 'PR002', name: '李华', company: '杭州数联网络', location: 'A栋正门', direction: 'in', method: '人脸识别', time: '2026-07-21 08:55' },
  { id: 'PR003', name: '访客-王先生', company: '来访', location: 'C栋正门', direction: 'in', method: '访客码', time: '2026-07-21 09:15' },
  { id: 'PR004', name: '赵磊', company: '腾讯科技', location: 'C栋正门', direction: 'out', method: '人脸识别', time: '2026-07-21 08:30' },
  { id: 'PR005', name: '周杰', company: '大疆创新', location: 'B栋正门', direction: 'in', method: '刷卡', time: '2026-07-21 09:10' },
]

export const visitors: Visitor[] = [
  { id: 'V001', name: '王建国', phone: '138****2345', visitCompany: '腾讯科技（深圳）', visitPerson: '赵磊', expectedTime: '2026-07-21 14:00', status: 'approved', purpose: '商务洽谈' },
  { id: 'V002', name: '刘美玲', phone: '139****6789', visitCompany: '深圳云智科技', visitPerson: '张明', expectedTime: '2026-07-21 10:30', status: 'checkedin', purpose: '面试' },
  { id: 'V003', name: '陈大伟', phone: '137****3456', visitCompany: '华为技术服务', visitPerson: '孙涛', expectedTime: '2026-07-22 09:00', status: 'pending', purpose: '项目对接' },
  { id: 'V004', name: '林小红', phone: '136****7890', visitCompany: '上海锐思数据', visitPerson: '刘洋', expectedTime: '2026-07-21 15:30', status: 'approved', purpose: '技术交流' },
  { id: 'V005', name: '黄志明', phone: '135****4567', visitCompany: '大疆创新研发部', visitPerson: '周杰', expectedTime: '2026-07-20 16:00', status: 'completed', purpose: '设备维修' },
]

export const parkingStats = {
  totalSpaces: 500,
  usedSpaces: 387,
  monthlyCards: 256,
  todayTemporary: 131,
}

export const parkingRecords: ParkingRecord[] = [
  { id: 'PK001', plate: '粤B·12345', type: 'monthly', owner: '张明', entryTime: '2026-07-21 08:30', area: 'A区' },
  { id: 'PK002', plate: '粤B·67890', type: 'monthly', owner: '赵磊', entryTime: '2026-07-21 08:15', area: 'A区' },
  { id: 'PK003', plate: '浙A·11111', type: 'temporary', entryTime: '2026-07-21 09:00', area: 'B区', exitTime: '2026-07-21 11:30', fee: 15 },
  { id: 'PK004', plate: '京C·22222', type: 'temporary', entryTime: '2026-07-21 10:20', area: 'B区' },
  { id: 'PK005', plate: '粤B·33333', type: 'monthly', owner: '周杰', entryTime: '2026-07-21 07:50', area: 'A区' },
  { id: 'PK006', plate: '沪D·44444', type: 'temporary', entryTime: '2026-07-21 08:45', exitTime: '2026-07-21 09:30', fee: 5, area: 'B区' },
]
