// Asset management mock data
export interface Room {
  id: string
  building: string
  floor: number
  roomNo: string
  area: number
  status: 'vacant' | 'rented' | 'renovating'
  price: number
  tenant?: string
  type: 'office' | 'commercial' | 'warehouse'
}

export interface Building {
  id: string
  name: string
  floors: number
  totalArea: number
  rentedArea: number
  children?: Floor[]
}

export interface Floor {
  id: string
  name: string
  rooms: Room[]
}

export const assetStats = {
  totalArea: 52000,
  rentableArea: 48000,
  rentedArea: 42000,
  vacancyRate: 12.5,
  totalBuildings: 5,
  totalRooms: 320,
}

export const buildings: Building[] = [
  {
    id: 'A',
    name: 'A栋（科技大厦）',
    floors: 12,
    totalArea: 12000,
    rentedArea: 10800,
  },
  {
    id: 'B',
    name: 'B栋（创新中心）',
    floors: 8,
    totalArea: 9600,
    rentedArea: 8200,
  },
  {
    id: 'C',
    name: 'C栋（企业总部）',
    floors: 15,
    totalArea: 15000,
    rentedArea: 13500,
  },
  {
    id: 'D',
    name: 'D栋（商业配套）',
    floors: 4,
    totalArea: 6400,
    rentedArea: 5100,
  },
  {
    id: 'E',
    name: 'E栋（研发基地）',
    floors: 10,
    totalArea: 9000,
    rentedArea: 4400,
  },
]

export const rooms: Room[] = [
  { id: 'A-301', building: 'A栋', floor: 3, roomNo: '301', area: 156, status: 'rented', price: 4.5, tenant: '深圳云智科技有限公司', type: 'office' },
  { id: 'A-302', building: 'A栋', floor: 3, roomNo: '302', area: 203, status: 'rented', price: 4.5, tenant: '杭州数联网络科技', type: 'office' },
  { id: 'A-303', building: 'A栋', floor: 3, roomNo: '303', area: 128, status: 'vacant', price: 4.5, type: 'office' },
  { id: 'A-501', building: 'A栋', floor: 5, roomNo: '501', area: 320, status: 'rented', price: 4.8, tenant: '北京星辰人工智能', type: 'office' },
  { id: 'A-502', building: 'A栋', floor: 5, roomNo: '502', area: 185, status: 'renovating', price: 4.8, type: 'office' },
  { id: 'B-201', building: 'B栋', floor: 2, roomNo: '201', area: 95, status: 'rented', price: 3.8, tenant: '广州微创新电子', type: 'office' },
  { id: 'B-202', building: 'B栋', floor: 2, roomNo: '202', area: 110, status: 'vacant', price: 3.8, type: 'office' },
  { id: 'B-401', building: 'B栋', floor: 4, roomNo: '401', area: 260, status: 'rented', price: 4.0, tenant: '上海锐思数据科技', type: 'office' },
  { id: 'C-801', building: 'C栋', floor: 8, roomNo: '801', area: 500, status: 'rented', price: 5.2, tenant: '腾讯科技（深圳）', type: 'office' },
  { id: 'C-802', building: 'C栋', floor: 8, roomNo: '802', area: 450, status: 'rented', price: 5.2, tenant: '华为技术服务', type: 'office' },
  { id: 'C-1001', building: 'C栋', floor: 10, roomNo: '1001', area: 380, status: 'vacant', price: 5.5, type: 'office' },
  { id: 'D-101', building: 'D栋', floor: 1, roomNo: '101', area: 200, status: 'rented', price: 6.0, tenant: '星巴克咖啡', type: 'commercial' },
  { id: 'D-102', building: 'D栋', floor: 1, roomNo: '102', area: 150, status: 'rented', price: 5.8, tenant: '全家便利店', type: 'commercial' },
  { id: 'D-201', building: 'D栋', floor: 2, roomNo: '201', area: 300, status: 'vacant', price: 5.0, type: 'commercial' },
  { id: 'E-301', building: 'E栋', floor: 3, roomNo: '301', area: 400, status: 'rented', price: 3.5, tenant: '大疆创新研发部', type: 'office' },
  { id: 'E-302', building: 'E栋', floor: 3, roomNo: '302', area: 350, status: 'vacant', price: 3.5, type: 'office' },
]

export const roomDetail = {
  id: 'A-301',
  building: 'A栋（科技大厦）',
  floor: 3,
  roomNo: '301',
  area: 156,
  status: 'rented' as const,
  price: 4.5,
  type: 'office' as const,
  tenant: '深圳云智科技有限公司',
  leaseStart: '2025-03-01',
  leaseEnd: '2027-02-28',
  decoration: '精装修',
  orientation: '南向',
  facilities: ['中央空调', '网络布线', '独立电表', '消防喷淋'],
  leaseHistory: [
    { period: '2025.03 - 2027.02', tenant: '深圳云智科技有限公司', price: 4.5 },
    { period: '2023.06 - 2025.02', tenant: '南京智联软件', price: 4.2 },
    { period: '2022.01 - 2023.05', tenant: '空置', price: 0 },
  ],
  devices: [
    { name: '空调机组 A3-01', type: '暖通', status: '正常', lastCheck: '2026-07-15' },
    { name: '烟感探测器 A3-01-S', type: '消防', status: '正常', lastCheck: '2026-07-10' },
    { name: '智能电表 A3-01-E', type: '电气', status: '正常', lastCheck: '2026-07-18' },
  ],
}
