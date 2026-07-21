// Lease management mock data
export interface Tenant {
  id: string
  name: string
  contact: string
  phone: string
  building: string
  rooms: string[]
  area: number
  moveInDate: string
  contractStatus: 'active' | 'expiring' | 'expired'
  industry: string
}

export interface Contract {
  id: string
  tenant: string
  rooms: string
  startDate: string
  endDate: string
  monthlyRent: number
  deposit: number
  incrementRate: number
  status: 'active' | 'expiring' | 'expired' | 'terminated'
}

export interface Bill {
  id: string
  tenant: string
  type: string
  period: string
  amount: number
  dueDate: string
  status: 'paid' | 'unpaid' | 'overdue'
  paidDate?: string
}

export const tenants: Tenant[] = [
  { id: 'T001', name: '深圳云智科技有限公司', contact: '张明', phone: '138****5678', building: 'A栋', rooms: ['301', '302'], area: 359, moveInDate: '2025-03-01', contractStatus: 'active', industry: '人工智能' },
  { id: 'T002', name: '杭州数联网络科技', contact: '李华', phone: '139****1234', building: 'A栋', rooms: ['302'], area: 203, moveInDate: '2024-06-15', contractStatus: 'active', industry: '互联网' },
  { id: 'T003', name: '北京星辰人工智能', contact: '王强', phone: '137****9876', building: 'A栋', rooms: ['501'], area: 320, moveInDate: '2024-01-01', contractStatus: 'expiring', industry: '人工智能' },
  { id: 'T004', name: '广州微创新电子', contact: '陈丽', phone: '136****5432', building: 'B栋', rooms: ['201'], area: 95, moveInDate: '2025-05-01', contractStatus: 'active', industry: '电子制造' },
  { id: 'T005', name: '上海锐思数据科技', contact: '刘洋', phone: '135****8765', building: 'B栋', rooms: ['401'], area: 260, moveInDate: '2023-09-01', contractStatus: 'active', industry: '大数据' },
  { id: 'T006', name: '腾讯科技（深圳）', contact: '赵磊', phone: '134****2345', building: 'C栋', rooms: ['801'], area: 500, moveInDate: '2022-01-01', contractStatus: 'active', industry: '互联网' },
  { id: 'T007', name: '华为技术服务', contact: '孙涛', phone: '133****6789', building: 'C栋', rooms: ['802'], area: 450, moveInDate: '2022-06-01', contractStatus: 'active', industry: '通信' },
  { id: 'T008', name: '大疆创新研发部', contact: '周杰', phone: '132****3456', building: 'E栋', rooms: ['301'], area: 400, moveInDate: '2024-03-01', contractStatus: 'expiring', industry: '无人机' },
  { id: 'T009', name: '星巴克咖啡', contact: '吴芳', phone: '131****7890', building: 'D栋', rooms: ['101'], area: 200, moveInDate: '2023-01-01', contractStatus: 'active', industry: '餐饮' },
  { id: 'T010', name: '全家便利店', contact: '郑凯', phone: '130****4567', building: 'D栋', rooms: ['102'], area: 150, moveInDate: '2023-06-01', contractStatus: 'active', industry: '零售' },
]

export const contracts: Contract[] = [
  { id: 'HT-2025-001', tenant: '深圳云智科技有限公司', rooms: 'A栋301-302', startDate: '2025-03-01', endDate: '2027-02-28', monthlyRent: 48645, deposit: 97290, incrementRate: 5, status: 'active' },
  { id: 'HT-2024-008', tenant: '杭州数联网络科技', rooms: 'A栋302', startDate: '2024-06-15', endDate: '2026-06-14', monthlyRent: 27507, deposit: 55014, incrementRate: 3, status: 'active' },
  { id: 'HT-2024-001', tenant: '北京星辰人工智能', rooms: 'A栋501', startDate: '2024-01-01', endDate: '2026-08-31', monthlyRent: 46080, deposit: 92160, incrementRate: 5, status: 'expiring' },
  { id: 'HT-2025-005', tenant: '广州微创新电子', rooms: 'B栋201', startDate: '2025-05-01', endDate: '2027-04-30', monthlyRent: 10830, deposit: 21660, incrementRate: 3, status: 'active' },
  { id: 'HT-2023-012', tenant: '上海锐思数据科技', rooms: 'B栋401', startDate: '2023-09-01', endDate: '2026-08-31', monthlyRent: 31200, deposit: 62400, incrementRate: 5, status: 'expiring' },
  { id: 'HT-2022-001', tenant: '腾讯科技（深圳）', rooms: 'C栋801', startDate: '2022-01-01', endDate: '2027-12-31', monthlyRent: 78000, deposit: 156000, incrementRate: 5, status: 'active' },
  { id: 'HT-2022-006', tenant: '华为技术服务', rooms: 'C栋802', startDate: '2022-06-01', endDate: '2027-05-31', monthlyRent: 70200, deposit: 140400, incrementRate: 5, status: 'active' },
  { id: 'HT-2024-003', tenant: '大疆创新研发部', rooms: 'E栋301', startDate: '2024-03-01', endDate: '2026-09-30', monthlyRent: 42000, deposit: 84000, incrementRate: 3, status: 'expiring' },
]

export const bills: Bill[] = [
  { id: 'BILL-2026-0701', tenant: '深圳云智科技有限公司', type: '租金', period: '2026年7月', amount: 48645, dueDate: '2026-07-05', status: 'paid', paidDate: '2026-07-03' },
  { id: 'BILL-2026-0702', tenant: '杭州数联网络科技', type: '租金', period: '2026年7月', amount: 27507, dueDate: '2026-07-05', status: 'paid', paidDate: '2026-07-04' },
  { id: 'BILL-2026-0703', tenant: '北京星辰人工智能', type: '租金', period: '2026年7月', amount: 46080, dueDate: '2026-07-05', status: 'overdue' },
  { id: 'BILL-2026-0704', tenant: '广州微创新电子', type: '租金', period: '2026年7月', amount: 10830, dueDate: '2026-07-05', status: 'paid', paidDate: '2026-07-05' },
  { id: 'BILL-2026-0705', tenant: '上海锐思数据科技', type: '租金', period: '2026年7月', amount: 31200, dueDate: '2026-07-05', status: 'unpaid' },
  { id: 'BILL-2026-0706', tenant: '腾讯科技（深圳）', type: '租金', period: '2026年7月', amount: 78000, dueDate: '2026-07-05', status: 'paid', paidDate: '2026-07-01' },
  { id: 'BILL-2026-0707', tenant: '华为技术服务', type: '租金', period: '2026年7月', amount: 70200, dueDate: '2026-07-05', status: 'paid', paidDate: '2026-07-02' },
  { id: 'BILL-2026-0708', tenant: '大疆创新研发部', type: '租金', period: '2026年7月', amount: 42000, dueDate: '2026-07-05', status: 'unpaid' },
  { id: 'BILL-2026-0709', tenant: '深圳云智科技有限公司', type: '物业费', period: '2026年7月', amount: 5385, dueDate: '2026-07-10', status: 'unpaid' },
  { id: 'BILL-2026-0710', tenant: '星巴克咖啡', type: '租金', period: '2026年7月', amount: 36000, dueDate: '2026-07-05', status: 'paid', paidDate: '2026-07-04' },
]

export const billStats = {
  totalReceivable: 395847,
  totalReceived: 262432,
  totalOverdue: 46080,
  collectionRate: 66.3,
}
