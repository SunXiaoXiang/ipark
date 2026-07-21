// Enterprise service mock data
export interface MeetingRoom {
  id: string
  name: string
  location: string
  capacity: number
  facilities: string[]
  status: 'available' | 'in-use' | 'reserved'
  currentBooking?: string
}

export interface Booking {
  id: string
  room: string
  company: string
  organizer: string
  date: string
  timeSlot: string
  topic: string
  attendees: number
}

export interface Enterprise {
  id: string
  name: string
  building: string
  floor: string
  contact: string
  phone: string
  email: string
  industry: string
  employees: number
}

export interface ServiceRequest {
  id: string
  company: string
  type: string
  title: string
  description: string
  createTime: string
  status: 'pending' | 'processing' | 'completed'
}

export const meetingRooms: MeetingRoom[] = [
  { id: 'MR01', name: '星辰厅', location: 'A栋2层', capacity: 20, facilities: ['投影仪', '白板', '视频会议'], status: 'in-use', currentBooking: '深圳云智科技 - 产品评审会' },
  { id: 'MR02', name: '云端厅', location: 'A栋2层', capacity: 10, facilities: ['投影仪', '白板'], status: 'available' },
  { id: 'MR03', name: '创新厅', location: 'B栋3层', capacity: 30, facilities: ['投影仪', '音响', '视频会议', '录播'], status: 'reserved', currentBooking: '腾讯科技 - 季度汇报' },
  { id: 'MR04', name: '思享厅', location: 'C栋5层', capacity: 8, facilities: ['电视屏', '白板'], status: 'available' },
  { id: 'MR05', name: '路演厅', location: 'D栋3层', capacity: 50, facilities: ['投影仪', '音响', '舞台', '录播'], status: 'available' },
]

export const bookings: Booking[] = [
  { id: 'BK001', room: '星辰厅', company: '深圳云智科技', organizer: '张明', date: '2026-07-21', timeSlot: '09:00-11:00', topic: '产品评审会', attendees: 12 },
  { id: 'BK002', room: '创新厅', company: '腾讯科技', organizer: '赵磊', date: '2026-07-21', timeSlot: '14:00-16:00', topic: '季度汇报', attendees: 25 },
  { id: 'BK003', room: '云端厅', company: '杭州数联网络', organizer: '李华', date: '2026-07-21', timeSlot: '15:00-16:30', topic: '技术方案讨论', attendees: 6 },
  { id: 'BK004', room: '思享厅', company: '上海锐思数据', organizer: '刘洋', date: '2026-07-22', timeSlot: '10:00-11:30', topic: '客户对接', attendees: 4 },
  { id: 'BK005', room: '路演厅', company: '园区管委会', organizer: '管理处', date: '2026-07-25', timeSlot: '14:00-17:00', topic: '创业路演活动', attendees: 45 },
]

export const enterprises: Enterprise[] = [
  { id: 'E001', name: '深圳云智科技有限公司', building: 'A栋', floor: '3层', contact: '张明', phone: '0755-8888-1234', email: 'contact@yunzhi.com', industry: '人工智能', employees: 85 },
  { id: 'E002', name: '杭州数联网络科技', building: 'A栋', floor: '3层', contact: '李华', phone: '0755-8888-2345', email: 'info@shulian.com', industry: '互联网', employees: 42 },
  { id: 'E003', name: '北京星辰人工智能', building: 'A栋', floor: '5层', contact: '王强', phone: '0755-8888-3456', email: 'hr@xingchen.ai', industry: '人工智能', employees: 120 },
  { id: 'E004', name: '腾讯科技（深圳）', building: 'C栋', floor: '8层', contact: '赵磊', phone: '0755-8888-4567', email: 'sz@tencent.com', industry: '互联网', employees: 350 },
  { id: 'E005', name: '华为技术服务', building: 'C栋', floor: '8层', contact: '孙涛', phone: '0755-8888-5678', email: 'service@huawei.com', industry: '通信', employees: 280 },
  { id: 'E006', name: '大疆创新研发部', building: 'E栋', floor: '3层', contact: '周杰', phone: '0755-8888-6789', email: 'rd@dji.com', industry: '无人机', employees: 150 },
  { id: 'E007', name: '上海锐思数据科技', building: 'B栋', floor: '4层', contact: '刘洋', phone: '0755-8888-7890', email: 'info@ruisi.com', industry: '大数据', employees: 65 },
  { id: 'E008', name: '星巴克咖啡', building: 'D栋', floor: '1层', contact: '吴芳', phone: '0755-8888-8901', email: 'store@starbucks.com', industry: '餐饮', employees: 15 },
]

export const serviceRequests: ServiceRequest[] = [
  { id: 'SR001', company: '深圳云智科技', type: '网络服务', title: '申请增加带宽至1000M', description: '因业务扩展，需要将网络带宽从500M升级至1000M', createTime: '2026-07-21 09:00', status: 'pending' },
  { id: 'SR002', company: '腾讯科技', type: '场地服务', title: '申请使用路演厅举办活动', description: '计划7月25日举办技术分享活动，需要路演厅半天', createTime: '2026-07-20 14:30', status: 'processing' },
  { id: 'SR003', company: '大疆创新', type: '行政服务', title: '申请增加临时工位', description: '项目组新增5名实习生，需要临时工位安排', createTime: '2026-07-19 11:00', status: 'completed' },
  { id: 'SR004', company: '上海锐思数据', type: 'IT服务', title: '服务器机房扩容申请', description: '需要增加2个机柜用于新部署的GPU服务器', createTime: '2026-07-18 16:00', status: 'processing' },
]
