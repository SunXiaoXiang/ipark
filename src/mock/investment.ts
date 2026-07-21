// 招商引进模块 Mock 数据

// ========== 招商线索 ==========
export interface Lead {
  id: string
  company: string
  contact: string
  phone: string
  source: string
  industry: string
  demandArea: number
  budget: string
  status: 'new' | 'following' | 'converted' | 'invalid'
  createTime: string
  follower: string
  remark: string
}

export const leads: Lead[] = [
  { id: 'LD-001', company: '深圳未来智能科技有限公司', contact: '陈总', phone: '138****1001', source: '线上推广', industry: '人工智能', demandArea: 500, budget: '4-5元/m²/天', status: 'following', createTime: '2026-07-18', follower: '王招商', remark: '对A栋高区有兴趣，需要看场地' },
  { id: 'LD-002', company: '杭州绿源环保科技', contact: '林经理', phone: '139****1002', source: '中介推荐', industry: '环保科技', demandArea: 300, budget: '3-4元/m²/天', status: 'new', createTime: '2026-07-20', follower: '', remark: '需要带装修的办公室' },
  { id: 'LD-003', company: '北京数据星河科技', contact: '赵总监', phone: '137****1003', source: '老客户转介', industry: '大数据', demandArea: 800, budget: '5-6元/m²/天', status: 'following', createTime: '2026-07-15', follower: '李经理', remark: '计划9月入驻，正在对比多个园区' },
  { id: 'LD-004', company: '上海芯联半导体', contact: '周工', phone: '136****1004', source: '展会获客', industry: '半导体', demandArea: 1200, budget: '4-5元/m²/天', status: 'converted', createTime: '2026-07-01', follower: '王招商', remark: '已签约C栋10层' },
  { id: 'LD-005', company: '广州云帆网络', contact: '吴总', phone: '135****1005', source: '线上推广', industry: '互联网', demandArea: 200, budget: '3-4元/m²/天', status: 'invalid', createTime: '2026-07-10', follower: '李经理', remark: '预算不足，已放弃' },
  { id: 'LD-006', company: '成都天府生物医药', contact: '刘博士', phone: '134****1006', source: '政府推荐', industry: '生物医药', demandArea: 600, budget: '4-5元/m²/天', status: 'new', createTime: '2026-07-21', follower: '', remark: '需要实验室配套' },
]

// ========== 客户管理 ==========
export interface Customer {
  id: string
  company: string
  contact: string
  phone: string
  industry: string
  level: 'A' | 'B' | 'C'
  status: 'potential' | 'negotiating' | 'signed' | 'settled'
  follower: string
  lastFollow: string
  source: string
}

export const customers: Customer[] = [
  { id: 'CU-001', company: '深圳未来智能科技', contact: '陈总', phone: '138****1001', industry: '人工智能', level: 'A', status: 'negotiating', follower: '王招商', lastFollow: '2026-07-20', source: '线上推广' },
  { id: 'CU-002', company: '北京数据星河科技', contact: '赵总监', phone: '137****1003', industry: '大数据', level: 'A', status: 'negotiating', follower: '李经理', lastFollow: '2026-07-19', source: '老客户转介' },
  { id: 'CU-003', company: '上海芯联半导体', contact: '周工', phone: '136****1004', industry: '半导体', level: 'A', status: 'signed', follower: '王招商', lastFollow: '2026-07-18', source: '展会获客' },
  { id: 'CU-004', company: '杭州绿源环保科技', contact: '林经理', phone: '139****1002', industry: '环保科技', level: 'B', status: 'potential', follower: '李经理', lastFollow: '2026-07-20', source: '中介推荐' },
  { id: 'CU-005', company: '成都天府生物医药', contact: '刘博士', phone: '134****1006', industry: '生物医药', level: 'B', status: 'potential', follower: '王招商', lastFollow: '2026-07-21', source: '政府推荐' },
  { id: 'CU-006', company: '腾讯科技（深圳）', contact: '赵磊', phone: '134****2345', industry: '互联网', level: 'A', status: 'settled', follower: '王招商', lastFollow: '2026-07-15', source: '直接拜访' },
  { id: 'CU-007', company: '华为技术服务', contact: '孙涛', phone: '133****6789', industry: '通信', level: 'A', status: 'settled', follower: '李经理', lastFollow: '2026-07-12', source: '直接拜访' },
]

// ========== 招商项目 ==========
export interface Project {
  id: string
  name: string
  company: string
  industry: string
  area: number
  building: string
  investment: string
  expectedTax: number
  status: 'negotiating' | 'signed' | 'settling' | 'settled' | 'terminated'
  manager: string
  startDate: string
  progress: number
}

export const projects: Project[] = [
  { id: 'PJ-001', name: '芯联半导体研发中心', company: '上海芯联半导体', industry: '半导体', area: 1200, building: 'C栋10层', investment: '5000万', expectedTax: 800, status: 'settling', manager: '王招商', startDate: '2026-07-01', progress: 60 },
  { id: 'PJ-002', name: '数据星河总部搬迁', company: '北京数据星河科技', industry: '大数据', area: 800, building: 'B栋5-6层', investment: '3000万', expectedTax: 500, status: 'negotiating', manager: '李经理', startDate: '2026-07-15', progress: 30 },
  { id: 'PJ-003', name: '未来智能AI实验室', company: '深圳未来智能科技', industry: '人工智能', area: 500, building: 'A栋8层', investment: '2000万', expectedTax: 350, status: 'negotiating', manager: '王招商', startDate: '2026-07-18', progress: 20 },
  { id: 'PJ-004', name: '天府生物医药研发基地', company: '成都天府生物医药', industry: '生物医药', area: 600, building: 'E栋5层', investment: '4000万', expectedTax: 600, status: 'negotiating', manager: '李经理', startDate: '2026-07-21', progress: 10 },
  { id: 'PJ-005', name: '腾讯科技扩容项目', company: '腾讯科技（深圳）', industry: '互联网', area: 1000, building: 'C栋9层', investment: '8000万', expectedTax: 1500, status: 'settled', manager: '王招商', startDate: '2026-03-01', progress: 100 },
]

// ========== 招商代办 ==========
export interface AgencyItem {
  id: string
  title: string
  project: string
  company: string
  type: string
  handler: string
  deadline: string
  status: 'pending' | 'processing' | 'completed' | 'overdue'
  priority: 'high' | 'medium' | 'low'
}

export const agencyItems: AgencyItem[] = [
  { id: 'AG-001', title: '协助芯联半导体办理工商注册', project: '芯联半导体研发中心', company: '上海芯联半导体', type: '工商登记', handler: '张代办', deadline: '2026-07-25', status: 'processing', priority: 'high' },
  { id: 'AG-002', title: '准备数据星河入驻材料清单', project: '数据星河总部搬迁', company: '北京数据星河科技', type: '材料准备', handler: '李经理', deadline: '2026-07-23', status: 'pending', priority: 'high' },
  { id: 'AG-003', title: '对接未来智能环评报告', project: '未来智能AI实验室', company: '深圳未来智能科技', type: '环评审批', handler: '王招商', deadline: '2026-07-30', status: 'pending', priority: 'medium' },
  { id: 'AG-004', title: '芯联半导体税务登记', project: '芯联半导体研发中心', company: '上海芯联半导体', type: '税务登记', handler: '张代办', deadline: '2026-07-28', status: 'pending', priority: 'medium' },
  { id: 'AG-005', title: '天府生物医药实验室资质申报', project: '天府生物医药研发基地', company: '成都天府生物医药', type: '资质申报', handler: '李经理', deadline: '2026-08-05', status: 'pending', priority: 'low' },
  { id: 'AG-006', title: '腾讯扩容项目消防备案', project: '腾讯科技扩容项目', company: '腾讯科技（深圳）', type: '消防备案', handler: '张代办', deadline: '2026-07-10', status: 'completed', priority: 'high' },
  { id: 'AG-007', title: '绿源环保优惠政策申请', project: '—', company: '杭州绿源环保科技', type: '政策申报', handler: '王招商', deadline: '2026-07-15', status: 'overdue', priority: 'medium' },
]

// ========== 项目入驻 ==========
export interface Settlement {
  id: string
  project: string
  company: string
  building: string
  area: number
  applyDate: string
  expectedDate: string
  status: 'applying' | 'reviewing' | 'approved' | 'completed'
  steps: { name: string; done: boolean }[]
}

export const settlements: Settlement[] = [
  {
    id: 'ST-001', project: '芯联半导体研发中心', company: '上海芯联半导体', building: 'C栋10层', area: 1200,
    applyDate: '2026-07-05', expectedDate: '2026-08-15', status: 'reviewing',
    steps: [{ name: '提交申请', done: true }, { name: '资质审核', done: true }, { name: '合同签署', done: false }, { name: '钥匙交接', done: false }, { name: '入驻完成', done: false }],
  },
  {
    id: 'ST-002', project: '腾讯科技扩容项目', company: '腾讯科技（深圳）', building: 'C栋9层', area: 1000,
    applyDate: '2026-03-01', expectedDate: '2026-05-01', status: 'completed',
    steps: [{ name: '提交申请', done: true }, { name: '资质审核', done: true }, { name: '合同签署', done: true }, { name: '钥匙交接', done: true }, { name: '入驻完成', done: true }],
  },
  {
    id: 'ST-003', project: '数据星河总部搬迁', company: '北京数据星河科技', building: 'B栋5-6层', area: 800,
    applyDate: '2026-07-20', expectedDate: '2026-09-01', status: 'applying',
    steps: [{ name: '提交申请', done: true }, { name: '资质审核', done: false }, { name: '合同签署', done: false }, { name: '钥匙交接', done: false }, { name: '入驻完成', done: false }],
  },
]

// ========== 装修审批 ==========
export interface DecorationApproval {
  id: string
  company: string
  building: string
  room: string
  area: number
  type: string
  applyDate: string
  expectedStart: string
  expectedEnd: string
  contractor: string
  status: 'pending' | 'approved' | 'rejected' | 'in-progress' | 'completed'
  approver?: string
}

export const decorationApprovals: DecorationApproval[] = [
  { id: 'DC-001', company: '上海芯联半导体', building: 'C栋', room: '1001-1005', area: 1200, type: '精装修', applyDate: '2026-07-10', expectedStart: '2026-07-20', expectedEnd: '2026-08-10', contractor: '深圳建工装饰', status: 'in-progress', approver: '张主管' },
  { id: 'DC-002', company: '北京数据星河科技', building: 'B栋', room: '501-602', area: 800, type: '标准装修', applyDate: '2026-07-18', expectedStart: '2026-08-01', expectedEnd: '2026-08-20', contractor: '待定', status: 'pending' },
  { id: 'DC-003', company: '腾讯科技（深圳）', building: 'C栋', room: '901-905', area: 1000, type: '精装修', applyDate: '2026-03-10', expectedStart: '2026-03-20', expectedEnd: '2026-04-15', contractor: '金螳螂装饰', status: 'completed', approver: '张主管' },
  { id: 'DC-004', company: '深圳未来智能科技', building: 'A栋', room: '801', area: 500, type: '局部改造', applyDate: '2026-07-21', expectedStart: '2026-08-05', expectedEnd: '2026-08-15', contractor: '待定', status: 'pending' },
]

// ========== 税收管理 ==========
export interface TaxRecord {
  id: string
  company: string
  industry: string
  year: number
  taxType: string
  amount: number
  quarter: string
  status: 'declared' | 'paid' | 'overdue'
}

export const taxSummary = {
  totalTax2026: 5680,
  totalTax2025: 4920,
  growthRate: 15.4,
  enterpriseCount: 42,
  avgTaxPerEnterprise: 135.2,
}

export const taxRecords: TaxRecord[] = [
  { id: 'TX-001', company: '腾讯科技（深圳）', industry: '互联网', year: 2026, taxType: '增值税', amount: 580, quarter: 'Q2', status: 'paid' },
  { id: 'TX-002', company: '腾讯科技（深圳）', industry: '互联网', year: 2026, taxType: '企业所得税', amount: 420, quarter: 'Q2', status: 'paid' },
  { id: 'TX-003', company: '华为技术服务', industry: '通信', year: 2026, taxType: '增值税', amount: 460, quarter: 'Q2', status: 'paid' },
  { id: 'TX-004', company: '华为技术服务', industry: '通信', year: 2026, taxType: '企业所得税', amount: 380, quarter: 'Q2', status: 'declared' },
  { id: 'TX-005', company: '大疆创新研发部', industry: '无人机', year: 2026, taxType: '增值税', amount: 320, quarter: 'Q2', status: 'paid' },
  { id: 'TX-006', company: '深圳云智科技', industry: '人工智能', year: 2026, taxType: '增值税', amount: 180, quarter: 'Q2', status: 'declared' },
  { id: 'TX-007', company: '北京星辰人工智能', industry: '人工智能', year: 2026, taxType: '企业所得税', amount: 150, quarter: 'Q2', status: 'overdue' },
  { id: 'TX-008', company: '上海锐思数据科技', industry: '大数据', year: 2026, taxType: '增值税', amount: 120, quarter: 'Q2', status: 'paid' },
]

export const taxByIndustry = [
  { industry: '互联网', amount: 1850 },
  { industry: '通信', amount: 1420 },
  { industry: '人工智能', amount: 860 },
  { industry: '无人机', amount: 620 },
  { industry: '大数据', amount: 480 },
  { industry: '其他', amount: 450 },
]
