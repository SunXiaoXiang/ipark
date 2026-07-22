import { describe, it, expect } from 'vitest'
import { dashboardStats, occupancyTrend, revenueComposition, workorderStats, todoList, announcements } from '@/mock/dashboard'
import { spaceTree, spaceStats, devices, sceneConfig } from '@/mock/space'
import { assetStats, buildings, rooms, roomDetail } from '@/mock/asset'
import { tenants, contracts, bills, billStats } from '@/mock/lease'
import { workorders, inspectionPlans, energyData } from '@/mock/property'
import { guardPoints, visitors, parkingStats, parkingRecords } from '@/mock/access'
import { meetingRooms, enterprises, serviceRequests } from '@/mock/service'
import { leads, customers, projects, settlements, taxSummary, taxRecords, taxByIndustry } from '@/mock/investment'

/**
 * Mock 数据契约测试
 * 确保各业务域 mock 数据的关键字段非空、列表非空，
 * 防止数据意外清空或字段缺失导致页面渲染异常。
 */

// ─── Dashboard ───────────────────────────────────────────
describe('Mock 数据契约：Dashboard', () => {
  it('dashboardStats 关键指标应为正数', () => {
    expect(dashboardStats.occupancyRate).toBeGreaterThan(0)
    expect(dashboardStats.monthlyRevenue).toBeGreaterThan(0)
    expect(dashboardStats.pendingWorkorders).toBeGreaterThanOrEqual(0)
    expect(dashboardStats.todayVisitors).toBeGreaterThanOrEqual(0)
  })

  it('occupancyTrend 应有 12 个月数据且 rate 均 >0', () => {
    expect(occupancyTrend).toHaveLength(12)
    occupancyTrend.forEach((item) => {
      expect(item.month).toBeTruthy()
      expect(item.rate).toBeGreaterThan(0)
    })
  })

  it('revenueComposition 每条应有 name 和正数 value', () => {
    expect(revenueComposition.length).toBeGreaterThan(0)
    revenueComposition.forEach((item) => {
      expect(item.name).toBeTruthy()
      expect(item.value).toBeGreaterThan(0)
    })
  })

  it('workorderStats 每条应有 type 和非负 count', () => {
    expect(workorderStats.length).toBeGreaterThan(0)
    workorderStats.forEach((item) => {
      expect(item.type).toBeTruthy()
      expect(item.count).toBeGreaterThanOrEqual(0)
    })
  })

  it('todoList 每条应有 id、title、type', () => {
    expect(todoList.length).toBeGreaterThan(0)
    todoList.forEach((item) => {
      expect(item.id).toBeDefined()
      expect(item.title).toBeTruthy()
      expect(item.type).toBeTruthy()
    })
  })

  it('announcements 每条应有 id、title、date', () => {
    expect(announcements.length).toBeGreaterThan(0)
    announcements.forEach((item) => {
      expect(item.id).toBeDefined()
      expect(item.title).toBeTruthy()
      expect(item.date).toBeTruthy()
    })
  })
})

// ─── 空间管理 ────────────────────────────────────────────
describe('Mock 数据契约：空间管理', () => {
  it('spaceTree 根节点应有 id、name、type=park 及 children', () => {
    expect(spaceTree.length).toBeGreaterThan(0)
    const root = spaceTree[0]
    expect(root.id).toBeTruthy()
    expect(root.name).toBeTruthy()
    expect(root.type).toBe('park')
    expect(root.children?.length).toBeGreaterThan(0)
  })

  it('spaceStats 关键统计应为正数', () => {
    expect(spaceStats.totalArea).toBeGreaterThan(0)
    expect(spaceStats.buildings).toBeGreaterThan(0)
    expect(spaceStats.rooms).toBeGreaterThan(0)
  })

  it('devices 每条应有 id、name、status', () => {
    expect(devices.length).toBeGreaterThan(0)
    devices.forEach((d) => {
      expect(d.id).toBeTruthy()
      expect(d.name).toBeTruthy()
      expect(['online', 'offline', 'warning']).toContain(d.status)
    })
  })

  it('sceneConfig.buildings 应有至少 1 栋且每栋有完整几何参数', () => {
    expect(sceneConfig.buildings.length).toBeGreaterThan(0)
    sceneConfig.buildings.forEach((b) => {
      expect(b.id).toBeTruthy()
      expect(b.name).toBeTruthy()
      expect(b.width).toBeGreaterThan(0)
      expect(b.depth).toBeGreaterThan(0)
      expect(b.height).toBeGreaterThan(0)
      expect(b.floors).toBeGreaterThan(0)
    })
  })
})

// ─── 资产管理 ────────────────────────────────────────────
describe('Mock 数据契约：资产管理', () => {
  it('assetStats 关键指标应为正数', () => {
    expect(assetStats.totalArea).toBeGreaterThan(0)
    expect(assetStats.totalRooms).toBeGreaterThan(0)
    expect(assetStats.totalBuildings).toBeGreaterThan(0)
  })

  it('buildings 每栋应有 id、name、正数 floors', () => {
    expect(buildings.length).toBeGreaterThan(0)
    buildings.forEach((b) => {
      expect(b.id).toBeTruthy()
      expect(b.name).toBeTruthy()
      expect(b.floors).toBeGreaterThan(0)
      expect(b.totalArea).toBeGreaterThan(0)
    })
  })

  it('rooms 每间应有 id、building、正数 area', () => {
    expect(rooms.length).toBeGreaterThan(0)
    rooms.forEach((r) => {
      expect(r.id).toBeTruthy()
      expect(r.building).toBeTruthy()
      expect(r.area).toBeGreaterThan(0)
      expect(['vacant', 'rented', 'renovating']).toContain(r.status)
    })
  })

  it('roomDetail 应有完整详情字段', () => {
    expect(roomDetail.id).toBeTruthy()
    expect(roomDetail.building).toBeTruthy()
    expect(roomDetail.area).toBeGreaterThan(0)
    expect(roomDetail.facilities.length).toBeGreaterThan(0)
    expect(roomDetail.leaseHistory.length).toBeGreaterThan(0)
  })
})

// ─── 租赁管理 ────────────────────────────────────────────
describe('Mock 数据契约：租赁管理', () => {
  it('tenants 每条应有 id、name、phone', () => {
    expect(tenants.length).toBeGreaterThan(0)
    tenants.forEach((t) => {
      expect(t.id).toBeTruthy()
      expect(t.name).toBeTruthy()
      expect(t.phone).toBeTruthy()
      expect(t.area).toBeGreaterThan(0)
    })
  })

  it('contracts 每条应有 id、tenant、正数 monthlyRent', () => {
    expect(contracts.length).toBeGreaterThan(0)
    contracts.forEach((c) => {
      expect(c.id).toBeTruthy()
      expect(c.tenant).toBeTruthy()
      expect(c.monthlyRent).toBeGreaterThan(0)
      expect(c.startDate).toBeTruthy()
      expect(c.endDate).toBeTruthy()
    })
  })

  it('bills 每条应有 id、tenant、正数 amount', () => {
    expect(bills.length).toBeGreaterThan(0)
    bills.forEach((b) => {
      expect(b.id).toBeTruthy()
      expect(b.tenant).toBeTruthy()
      expect(b.amount).toBeGreaterThan(0)
      expect(['paid', 'unpaid', 'overdue']).toContain(b.status)
    })
  })

  it('billStats 关键指标应为正数', () => {
    expect(billStats.totalReceivable).toBeGreaterThan(0)
    expect(billStats.totalReceived).toBeGreaterThan(0)
  })
})

// ─── 物业管理 ────────────────────────────────────────────
describe('Mock 数据契约：物业管理', () => {
  it('workorders 每条应有 id、title、status', () => {
    expect(workorders.length).toBeGreaterThan(0)
    workorders.forEach((w) => {
      expect(w.id).toBeTruthy()
      expect(w.title).toBeTruthy()
      expect(['pending', 'processing', 'completed']).toContain(w.status)
    })
  })

  it('inspectionPlans 每条应有 id、name、正数 items', () => {
    expect(inspectionPlans.length).toBeGreaterThan(0)
    inspectionPlans.forEach((p) => {
      expect(p.id).toBeTruthy()
      expect(p.name).toBeTruthy()
      expect(p.items).toBeGreaterThan(0)
    })
  })

  it('energyData 各能源类型应有月度数据', () => {
    expect(energyData.electricity.length).toBeGreaterThan(0)
    expect(energyData.water.length).toBeGreaterThan(0)
    expect(energyData.gas.length).toBeGreaterThan(0)
    expect(energyData.summary.electricityTotal).toBeGreaterThan(0)
  })
})

// ─── 通行管理 ────────────────────────────────────────────
describe('Mock 数据契约：通行管理', () => {
  it('guardPoints 每条应有 id、name、status', () => {
    expect(guardPoints.length).toBeGreaterThan(0)
    guardPoints.forEach((g) => {
      expect(g.id).toBeTruthy()
      expect(g.name).toBeTruthy()
      expect(['online', 'offline']).toContain(g.status)
    })
  })

  it('visitors 每条应有 id、name、phone、visitCompany', () => {
    expect(visitors.length).toBeGreaterThan(0)
    visitors.forEach((v) => {
      expect(v.id).toBeTruthy()
      expect(v.name).toBeTruthy()
      expect(v.phone).toBeTruthy()
      expect(v.visitCompany).toBeTruthy()
    })
  })

  it('parkingStats 关键指标应为正数', () => {
    expect(parkingStats.totalSpaces).toBeGreaterThan(0)
    expect(parkingStats.usedSpaces).toBeGreaterThan(0)
  })

  it('parkingRecords 每条应有 id、plate', () => {
    expect(parkingRecords.length).toBeGreaterThan(0)
    parkingRecords.forEach((p) => {
      expect(p.id).toBeTruthy()
      expect(p.plate).toBeTruthy()
    })
  })
})

// ─── 企业服务 ────────────────────────────────────────────
describe('Mock 数据契约：企业服务', () => {
  it('meetingRooms 每条应有 id、name、正数 capacity', () => {
    expect(meetingRooms.length).toBeGreaterThan(0)
    meetingRooms.forEach((m) => {
      expect(m.id).toBeTruthy()
      expect(m.name).toBeTruthy()
      expect(m.capacity).toBeGreaterThan(0)
    })
  })

  it('enterprises 每条应有 id、name、industry', () => {
    expect(enterprises.length).toBeGreaterThan(0)
    enterprises.forEach((e) => {
      expect(e.id).toBeTruthy()
      expect(e.name).toBeTruthy()
      expect(e.industry).toBeTruthy()
    })
  })

  it('serviceRequests 每条应有 id、title、status', () => {
    expect(serviceRequests.length).toBeGreaterThan(0)
    serviceRequests.forEach((s) => {
      expect(s.id).toBeTruthy()
      expect(s.title).toBeTruthy()
      expect(['pending', 'processing', 'completed']).toContain(s.status)
    })
  })
})

// ─── 招商引进 ────────────────────────────────────────────
describe('Mock 数据契约：招商引进', () => {
  it('leads 每条应有 id、company、contact、phone', () => {
    expect(leads.length).toBeGreaterThan(0)
    leads.forEach((l) => {
      expect(l.id).toBeTruthy()
      expect(l.company).toBeTruthy()
      expect(l.contact).toBeTruthy()
      expect(l.phone).toBeTruthy()
      expect(['new', 'following', 'converted', 'invalid']).toContain(l.status)
    })
  })

  it('customers 每条应有 id、company、level', () => {
    expect(customers.length).toBeGreaterThan(0)
    customers.forEach((c) => {
      expect(c.id).toBeTruthy()
      expect(c.company).toBeTruthy()
      expect(['A', 'B', 'C']).toContain(c.level)
    })
  })

  it('projects 每条应有 id、name、正数 area', () => {
    expect(projects.length).toBeGreaterThan(0)
    projects.forEach((p) => {
      expect(p.id).toBeTruthy()
      expect(p.name).toBeTruthy()
      expect(p.area).toBeGreaterThan(0)
    })
  })

  it('settlements 每条应有 id、project、steps 数组', () => {
    expect(settlements.length).toBeGreaterThan(0)
    settlements.forEach((s) => {
      expect(s.id).toBeTruthy()
      expect(s.project).toBeTruthy()
      expect(s.steps.length).toBeGreaterThan(0)
    })
  })

  it('taxRecords 每条应有 id、company、正数 amount', () => {
    expect(taxRecords.length).toBeGreaterThan(0)
    taxRecords.forEach((t) => {
      expect(t.id).toBeTruthy()
      expect(t.company).toBeTruthy()
      expect(t.amount).toBeGreaterThan(0)
    })
  })

  it('taxSummary 关键指标应为正数', () => {
    expect(taxSummary.totalTax2026).toBeGreaterThan(0)
    expect(taxSummary.enterpriseCount).toBeGreaterThan(0)
  })

  it('taxByIndustry 每条应有 industry 和正数 amount', () => {
    expect(taxByIndustry.length).toBeGreaterThan(0)
    taxByIndustry.forEach((t) => {
      expect(t.industry).toBeTruthy()
      expect(t.amount).toBeGreaterThan(0)
    })
  })
})
