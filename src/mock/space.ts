// 空间管理模块 Mock 数据

export interface SpaceNode {
  id: string
  name: string
  type: 'park' | 'building' | 'floor' | 'room' | 'device'
  status?: 'normal' | 'warning' | 'offline' | 'occupied' | 'vacant'
  children?: SpaceNode[]
  meta?: Record<string, string | number>
}

// 园区空间树
export const spaceTree: SpaceNode[] = [
  {
    id: 'park',
    name: 'iPark 智慧园区',
    type: 'park',
    children: [
      {
        id: 'building-A',
        name: 'A栋（科技大厦）',
        type: 'building',
        meta: { floors: 12, area: '12000m²', height: '48m' },
        children: [
          { id: 'floor-A-1', name: '1层（大堂/商业）', type: 'floor', meta: { area: '1000m²', rooms: 6 } },
          { id: 'floor-A-2', name: '2层（会议中心）', type: 'floor', meta: { area: '1000m²', rooms: 8 } },
          { id: 'floor-A-3', name: '3层（办公区）', type: 'floor', meta: { area: '1000m²', rooms: 10 } },
          { id: 'floor-A-5', name: '5层（办公区）', type: 'floor', meta: { area: '1000m²', rooms: 8 } },
        ],
      },
      {
        id: 'building-B',
        name: 'B栋（创新中心）',
        type: 'building',
        meta: { floors: 8, area: '9600m²', height: '32m' },
        children: [
          { id: 'floor-B-1', name: '1层（展示厅）', type: 'floor', meta: { area: '1200m²', rooms: 4 } },
          { id: 'floor-B-2', name: '2层（孵化区）', type: 'floor', meta: { area: '1200m²', rooms: 12 } },
          { id: 'floor-B-4', name: '4层（办公区）', type: 'floor', meta: { area: '1200m²', rooms: 8 } },
        ],
      },
      {
        id: 'building-C',
        name: 'C栋（企业总部）',
        type: 'building',
        meta: { floors: 15, area: '15000m²', height: '60m' },
        children: [
          { id: 'floor-C-1', name: '1层（大堂）', type: 'floor', meta: { area: '1000m²', rooms: 3 } },
          { id: 'floor-C-8', name: '8层（腾讯/华为）', type: 'floor', meta: { area: '1000m²', rooms: 4 } },
          { id: 'floor-C-10', name: '10层（芯联半导体）', type: 'floor', meta: { area: '1000m²', rooms: 5 } },
        ],
      },
      {
        id: 'building-D',
        name: 'D栋（商业配套）',
        type: 'building',
        meta: { floors: 4, area: '6400m²', height: '16m' },
        children: [
          { id: 'floor-D-1', name: '1层（餐饮/零售）', type: 'floor', meta: { area: '1600m²', rooms: 10 } },
          { id: 'floor-D-2', name: '2层（生活服务）', type: 'floor', meta: { area: '1600m²', rooms: 8 } },
        ],
      },
      {
        id: 'building-E',
        name: 'E栋（研发基地）',
        type: 'building',
        meta: { floors: 10, area: '9000m²', height: '40m' },
        children: [
          { id: 'floor-E-1', name: '1层（实验室）', type: 'floor', meta: { area: '900m²', rooms: 6 } },
          { id: 'floor-E-3', name: '3层（研发办公）', type: 'floor', meta: { area: '900m²', rooms: 8 } },
        ],
      },
    ],
  },
]

// 空间统计
export const spaceStats = {
  totalArea: 52000,
  usedArea: 42000,
  buildings: 5,
  floors: 49,
  rooms: 320,
  devices: 1280,
  onlinePeople: 856,
  parkedCars: 387,
}

// 设备列表
export interface DeviceItem {
  id: string
  name: string
  type: string
  location: string
  status: 'online' | 'offline' | 'warning'
  lastCheck: string
}

export const devices: DeviceItem[] = [
  { id: 'DV-001', name: '空调机组 A3-01', type: '暖通空调', location: 'A栋3层', status: 'online', lastCheck: '2026-07-20' },
  { id: 'DV-002', name: '电梯 B-01', type: '电梯', location: 'B栋', status: 'online', lastCheck: '2026-07-21' },
  { id: 'DV-003', name: '配电柜 C-08', type: '电气设备', location: 'C栋8层', status: 'warning', lastCheck: '2026-07-18' },
  { id: 'DV-004', name: '消防泵房 P-01', type: '消防设备', location: '地下1层', status: 'online', lastCheck: '2026-07-15' },
  { id: 'DV-005', name: '门禁控制器 A-01', type: '安防设备', location: 'A栋1层', status: 'online', lastCheck: '2026-07-21' },
  { id: 'DV-006', name: '监控摄像头 E-03', type: '安防设备', location: 'E栋3层', status: 'offline', lastCheck: '2026-07-19' },
  { id: 'DV-007', name: '给排水泵 W-02', type: '给排水', location: '地下2层', status: 'online', lastCheck: '2026-07-20' },
  { id: 'DV-008', name: '新风机组 D-01', type: '暖通空调', location: 'D栋1层', status: 'online', lastCheck: '2026-07-21' },
]

// 3D 场景配置数据
export const sceneConfig = {
  buildings: [
    { id: 'A', name: 'A栋', x: -30, z: -20, width: 12, depth: 12, height: 24, color: '#4a90d9', floors: 12 },
    { id: 'B', name: 'B栋', x: -10, z: -20, width: 10, depth: 10, height: 16, color: '#50b5a9', floors: 8 },
    { id: 'C', name: 'C栋', x: 12, z: -20, width: 14, depth: 14, height: 30, color: '#6366f1', floors: 15 },
    { id: 'D', name: 'D栋', x: -20, z: 10, width: 16, depth: 8, height: 8, color: '#f59e0b', floors: 4 },
    { id: 'E', name: 'E栋', x: 10, z: 10, width: 12, depth: 10, height: 20, color: '#10b981', floors: 10 },
  ],
  roads: [
    { points: [[-40, 0], [40, 0]], name: '主干道' },
    { points: [[0, -35], [0, 25]], name: '中心大道' },
  ],
  people: [
    { x: -25, z: -5, label: '张明' },
    { x: 5, z: -10, label: '李华' },
    { x: 15, z: 5, label: '王强' },
    { x: -8, z: 15, label: '赵磊' },
  ],
  cars: [
    { x: -35, z: 0, label: '粤B·12345' },
    { x: 30, z: 0, label: '浙A·67890' },
    { x: 0, z: 20, label: '京C·11111' },
  ],
  flowLines: [
    { from: [-40, 0], to: [-30, -20], name: 'A栋人流', color: '#2563eb' },
    { from: [0, -35], to: [12, -20], name: 'C栋车流', color: '#f59e0b' },
    { from: [0, 25], to: [-20, 10], name: 'D栋物流', color: '#10b981' },
  ],
}
