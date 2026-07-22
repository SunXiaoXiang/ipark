import { describe, it, expect } from 'vitest'
import router from '@/router'

/**
 * 路由表完整性回归测试
 * 确保所有已注册路由均可被正确解析，防止路由配置意外删除或路径拼写错误。
 */

// 所有已注册的命名路由及其期望路径（含父级前缀 /）
const expectedRoutes = [
  { name: 'Dashboard', path: '/dashboard' },
  // 资产管理
  { name: 'AssetOverview', path: '/asset/overview' },
  { name: 'AssetRooms', path: '/asset/rooms' },
  { name: 'AssetRoomDetail', path: '/asset/rooms/A-301' },
  // 租赁管理
  { name: 'LeaseTenants', path: '/lease/tenants' },
  { name: 'LeaseContracts', path: '/lease/contracts' },
  { name: 'LeaseBills', path: '/lease/bills' },
  // 物业运营
  { name: 'PropertyWorkorders', path: '/property/workorders' },
  { name: 'PropertyInspection', path: '/property/inspection' },
  { name: 'PropertyEnergy', path: '/property/energy' },
  // 智慧通行
  { name: 'AccessGuard', path: '/access/guard' },
  { name: 'AccessVisitors', path: '/access/visitors' },
  { name: 'AccessParking', path: '/access/parking' },
  // 企业服务
  { name: 'ServiceMeeting', path: '/service/meeting' },
  { name: 'ServiceDirectory', path: '/service/directory' },
  { name: 'ServiceRequests', path: '/service/requests' },
  // 招商引进
  { name: 'InvestLeads', path: '/investment/leads' },
  { name: 'InvestCustomers', path: '/investment/customers' },
  { name: 'InvestProjects', path: '/investment/projects' },
  { name: 'InvestAgency', path: '/investment/agency' },
  { name: 'InvestSettlement', path: '/investment/settlement' },
  { name: 'InvestDecoration', path: '/investment/decoration' },
  { name: 'InvestTax', path: '/investment/tax' },
  // 空间管理
  { name: 'SpaceList', path: '/space/list' },
  { name: 'SpaceVisualization', path: '/space/visualization' },
]

describe('路由表完整性', () => {
  it('应至少注册 22 条命名路由', () => {
    const namedRoutes = expectedRoutes.filter((r) => {
      const resolved = router.resolve(r.path)
      return resolved.name != null
    })
    expect(namedRoutes.length).toBeGreaterThanOrEqual(22)
  })

  it.each(expectedRoutes)('$name ($path) 应能正确解析', ({ name, path }) => {
    const resolved = router.resolve(path)
    expect(resolved.name).toBe(name)
    expect(resolved.matched.length).toBeGreaterThan(0)
  })

  it('根路径 / 应配置重定向到 /dashboard', () => {
    // router.resolve 不跟随 redirect，需要检查路由配置中的 redirect
    const rootRoute = router.getRoutes().find((r) => r.path === '/')
    expect(rootRoute).toBeDefined()
    expect(rootRoute?.redirect).toEqual('/dashboard')
  })

  it('不存在的路径应匹配空路由', () => {
    const resolved = router.resolve('/non-existent-page-xyz')
    // 未匹配到任何路由记录
    expect(resolved.matched.length).toBe(0)
  })
})
