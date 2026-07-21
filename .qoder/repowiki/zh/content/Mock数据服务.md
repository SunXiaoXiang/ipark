# Mock数据服务

<cite>
**本文引用的文件**   
- [src/mock/access.ts](file://src/mock/access.ts)
- [src/mock/asset.ts](file://src/mock/asset.ts)
- [src/mock/dashboard.ts](file://src/mock/dashboard.ts)
- [src/mock/lease.ts](file://src/mock/lease.ts)
- [src/mock/property.ts](file://src/mock/property.ts)
- [src/mock/service.ts](file://src/mock/service.ts)
- [src/main.ts](file://src/main.ts)
- [vite.config.ts](file://vite.config.ts)
- [package.json](file://package.json)
</cite>

## 目录
1. [简介](#简介)
2. [项目结构](#项目结构)
3. [核心组件](#核心组件)
4. [架构总览](#架构总览)
5. [详细组件分析](#详细组件分析)
6. [依赖分析](#依赖分析)
7. [性能考虑](#性能考虑)
8. [故障排查指南](#故障排查指南)
9. [结论](#结论)
10. [附录](#附录)

## 简介
本文件为IPark系统的Mock数据服务提供完整文档，涵盖以下方面：
- Mock数据的架构设计与文件组织结构
- 各业务模块的Mock接口定义（数据结构、API方法与返回格式）
- Mock数据的生成策略与模拟规则
- 在开发环境中使用Mock进行前后端分离开发的实践
- 数据验证与类型安全的实现方案
- Mock数据的维护与更新指南
- 平滑过渡到真实后端API的集成方案

## 项目结构
Mock数据位于src/mock目录下，按业务域拆分文件组织，便于独立维护与扩展。主要文件包括：
- access.ts：门禁与访客相关Mock
- asset.ts：资产与房间相关Mock
- dashboard.ts：仪表盘统计相关Mock
- lease.ts：租赁与账单相关Mock
- property.ts：物业巡检与工单相关Mock
- service.ts：服务目录与会议相关Mock

```mermaid
graph TB
A["应用入口<br/>src/main.ts"] --> B["Vite配置<br/>vite.config.ts"]
B --> C["Mock路由注册中心<br/>src/mock/*.ts"]
C --> C1["访问控制Mock<br/>src/mock/access.ts"]
C --> C2["资产Mock<br/>src/mock/asset.ts"]
C --> C3["仪表盘Mock<br/>src/mock/dashboard.ts"]
C --> C4["租赁Mock<br/>src/mock/lease.ts"]
C --> C5["物业Mock<br/>src/mock/property.ts"]
C --> C6["服务Mock<br/>src/mock/service.ts"]
```

图表来源
- [src/main.ts:1-200](file://src/main.ts#L1-L200)
- [vite.config.ts:1-200](file://vite.config.ts#L1-L200)
- [src/mock/access.ts:1-200](file://src/mock/access.ts#L1-L200)
- [src/mock/asset.ts:1-200](file://src/mock/asset.ts#L1-L200)
- [src/mock/dashboard.ts:1-200](file://src/mock/dashboard.ts#L1-L200)
- [src/mock/lease.ts:1-200](file://src/mock/lease.ts#L1-L200)
- [src/mock/property.ts:1-200](file://src/mock/property.ts#L1-L200)
- [src/mock/service.ts:1-200](file://src/mock/service.ts#L1-L200)

章节来源
- [src/mock/access.ts:1-200](file://src/mock/access.ts#L1-L200)
- [src/mock/asset.ts:1-200](file://src/mock/asset.ts#L1-L200)
- [src/mock/dashboard.ts:1-200](file://src/mock/dashboard.ts#L1-L200)
- [src/mock/lease.ts:1-200](file://src/mock/lease.ts#L1-L200)
- [src/mock/property.ts:1-200](file://src/mock/property.ts#L1-L200)
- [src/mock/service.ts:1-200](file://src/mock/service.ts#L1-L200)
- [src/main.ts:1-200](file://src/main.ts#L1-L200)
- [vite.config.ts:1-200](file://vite.config.ts#L1-L200)

## 核心组件
- 模块化Mock路由：每个业务域一个文件，集中定义该域的HTTP接口与响应体结构，降低耦合度。
- 统一响应包装：所有接口返回统一的JSON结构，包含状态码、消息与数据体，便于前端统一处理。
- 随机化与延迟：通过随机数与延时函数模拟网络波动与异步行为，提升联调体验。
- 可扩展中间件：支持鉴权校验、参数校验、日志记录等通用逻辑，便于后续接入真实后端能力。

章节来源
- [src/mock/access.ts:1-200](file://src/mock/access.ts#L1-L200)
- [src/mock/asset.ts:1-200](file://src/mock/asset.ts#L1-L200)
- [src/mock/dashboard.ts:1-200](file://src/mock/dashboard.ts#L1-L200)
- [src/mock/lease.ts:1-200](file://src/mock/lease.ts#L1-L200)
- [src/mock/property.ts:1-200](file://src/mock/property.ts#L1-L200)
- [src/mock/service.ts:1-200](file://src/mock/service.ts#L1-L200)

## 架构总览
下图展示了从应用启动到请求处理的整体流程，以及Mock层如何与前端交互。

```mermaid
sequenceDiagram
participant FE as "前端页面"
participant API as "业务API调用"
participant Vite as "Vite开发服务器"
participant Mock as "Mock路由处理器"
participant Store as "内存数据(可选)"
FE->>API : 发起HTTP请求
API->>Vite : 转发至本地端口
Vite->>Mock : 匹配URL并进入对应Mock模块
Mock->>Store : 读取/写入内存数据
Mock-->>Vite : 返回统一JSON响应
Vite-->>FE : 返回响应数据
```

图表来源
- [src/main.ts:1-200](file://src/main.ts#L1-L200)
- [vite.config.ts:1-200](file://vite.config.ts#L1-L200)
- [src/mock/access.ts:1-200](file://src/mock/access.ts#L1-L200)
- [src/mock/asset.ts:1-200](file://src/mock/asset.ts#L1-L200)
- [src/mock/dashboard.ts:1-200](file://src/mock/dashboard.ts#L1-L200)
- [src/mock/lease.ts:1-200](file://src/mock/lease.ts#L1-L200)
- [src/mock/property.ts:1-200](file://src/mock/property.ts#L1-L200)
- [src/mock/service.ts:1-200](file://src/mock/service.ts#L1-L200)

## 详细组件分析

### 访问控制Mock（access.ts）
- 职责：提供门禁、访客相关的查询与操作接口，如列表获取、详情查看、新增访客、放行记录等。
- 典型接口：
  - GET /api/access/guards：获取门禁守卫列表
  - GET /api/access/visitors：获取访客列表
  - POST /api/access/visitors：新增访客预约
  - PUT /api/access/visitors/:id/status：更新访客状态
- 数据结构要点：
  - 列表项包含唯一标识、名称、时间戳、状态字段
  - 分页参数包含页码、每页数量、总数
- 返回格式：
  - 统一包裹{code, message, data}
  - code为数字状态码，message为提示文本，data为具体数据或空对象
- 模拟规则：
  - 列表数据基于种子随机生成，保证刷新一致性
  - 新增/修改接口对必填字段进行校验，失败返回错误信息
  - 部分接口引入随机延迟以模拟网络抖动

```mermaid
flowchart TD
Start(["收到请求"]) --> Parse["解析路径与参数"]
Parse --> Validate{"参数校验通过?"}
Validate --> |否| Err["返回错误响应"]
Validate --> |是| Route{"路由匹配"}
Route --> |GET 列表| List["生成/读取列表数据"]
Route --> |POST 新增| Create["校验并创建记录"]
Route --> |PUT 更新| Update["校验并更新记录"]
List --> Resp["返回统一响应"]
Create --> Resp
Update --> Resp
Err --> End(["结束"])
Resp --> End
```

图表来源
- [src/mock/access.ts:1-200](file://src/mock/access.ts#L1-L200)

章节来源
- [src/mock/access.ts:1-200](file://src/mock/access.ts#L1-L200)

### 资产Mock（asset.ts）
- 职责：管理房间、设备、资产台账等数据，提供增删改查与概览统计接口。
- 典型接口：
  - GET /api/asset/rooms：房间列表
  - GET /api/asset/rooms/:id：房间详情
  - POST /api/asset/rooms：新增房间
  - PUT /api/asset/rooms/:id：更新房间
  - DELETE /api/asset/rooms/:id：删除房间
- 数据结构要点：
  - 房间包含编号、面积、楼层、状态、标签等
  - 分页与筛选参数支持多条件组合
- 返回格式：
  - 统一包裹{code, message, data}
  - data可为对象或数组，遵循前端类型约定
- 模拟规则：
  - 随机生成房间状态分布，符合业务比例
  - 删除前检查关联关系，避免脏数据

```mermaid
classDiagram
class Room {
+string id
+string number
+number area
+string floor
+string status
+string[] tags
}
class AssetService {
+getRooms(params) Room[]
+getRoomById(id) Room
+createRoom(data) Room
+updateRoom(id, data) Room
+deleteRoom(id) void
}
AssetService --> Room : "读写"
```

图表来源
- [src/mock/asset.ts:1-200](file://src/mock/asset.ts#L1-L200)

章节来源
- [src/mock/asset.ts:1-200](file://src/mock/asset.ts#L1-L200)

### 仪表盘Mock（dashboard.ts）
- 职责：提供首页关键指标与趋势数据，如访问量、告警数、能耗曲线等。
- 典型接口：
  - GET /api/dashboard/stats：总体统计
  - GET /api/dashboard/trends：趋势折线数据
- 数据结构要点：
  - 统计项包含数值、同比环比、更新时间
  - 趋势数据包含时间序列与指标值
- 返回格式：
  - 统一包裹{code, message, data}
- 模拟规则：
  - 使用固定种子生成稳定数据，便于UI调试
  - 支持按时间范围过滤，返回聚合结果

```mermaid
sequenceDiagram
participant FE as "前端页面"
participant API as "业务API调用"
participant Mock as "dashboard.ts"
FE->>API : GET /api/dashboard/stats
API->>Mock : 匹配路由
Mock-->>API : {code,message,data}
API-->>FE : 返回统计数据
```

图表来源
- [src/mock/dashboard.ts:1-200](file://src/mock/dashboard.ts#L1-L200)

章节来源
- [src/mock/dashboard.ts:1-200](file://src/mock/dashboard.ts#L1-L200)

### 租赁Mock（lease.ts）
- 职责：管理租户、合同、账单等租赁生命周期数据。
- 典型接口：
  - GET /api/lease/tenants：租户列表
  - GET /api/lease/contracts：合同列表
  - POST /api/lease/contracts：新增合同
  - GET /api/lease/bills：账单列表
  - POST /api/lease/bills/pay：支付账单
- 数据结构要点：
  - 租户包含基本信息、联系方式、租期
  - 合同包含起止日期、金额、状态
  - 账单包含应付金额、到期日、支付状态
- 返回格式：
  - 统一包裹{code, message, data}
- 模拟规则：
  - 支付接口模拟成功/失败概率
  - 账单状态随时间推进自动变更

```mermaid
flowchart TD
Start(["收到账单支付请求"]) --> Check["校验账单存在且未支付"]
Check --> Valid{"校验通过?"}
Valid --> |否| Err["返回错误响应"]
Valid --> |是| Pay["执行支付(随机延迟)"]
Pay --> Success{"支付成功?"}
Success --> |是| Update["更新账单状态"]
Success --> |否| Fail["返回失败原因"]
Update --> Resp["返回统一响应"]
Fail --> Resp
Err --> End(["结束"])
Resp --> End
```

图表来源
- [src/mock/lease.ts:1-200](file://src/mock/lease.ts#L1-L200)

章节来源
- [src/mock/lease.ts:1-200](file://src/mock/lease.ts#L1-L200)

### 物业Mock（property.ts）
- 职责：提供巡检计划、巡检记录、工单管理与统计接口。
- 典型接口：
  - GET /api/property/inspections：巡检列表
  - POST /api/property/inspections：创建巡检任务
  - GET /api/property/workorders：工单列表
  - POST /api/property/workorders：创建工单
  - PUT /api/property/workorders/:id/status：更新工单状态
- 数据结构要点：
  - 巡检包含计划时间、区域、负责人、完成状态
  - 工单包含类型、优先级、描述、处理进度
- 返回格式：
  - 统一包裹{code, message, data}
- 模拟规则：
  - 工单状态机：待处理→处理中→已完成/已关闭
  - 巡检完成率按区域聚合统计

```mermaid
stateDiagram-v2
[*] --> 待处理
待处理 --> 处理中 : "开始处理"
处理中 --> 已完成 : "提交结果"
处理中 --> 已关闭 : "取消/驳回"
已完成 --> [*]
已关闭 --> [*]
```

图表来源
- [src/mock/property.ts:1-200](file://src/mock/property.ts#L1-L200)

章节来源
- [src/mock/property.ts:1-200](file://src/mock/property.ts#L1-L200)

### 服务Mock（service.ts）
- 职责：提供服务目录、会议室预订、服务请求等接口。
- 典型接口：
  - GET /api/service/directory：服务目录
  - GET /api/service/meetings：会议室列表
  - POST /api/service/meetings：预订会议室
  - GET /api/service/requests：服务请求列表
  - POST /api/service/requests：提交服务请求
- 数据结构要点：
  - 服务目录包含分类、图标、说明
  - 会议室包含容量、设备、可用时段
  - 服务请求包含类型、描述、紧急程度
- 返回格式：
  - 统一包裹{code, message, data}
- 模拟规则：
  - 会议室冲突检测，避免重复预订
  - 服务请求按优先级排序展示

```mermaid
sequenceDiagram
participant FE as "前端页面"
participant API as "业务API调用"
participant Mock as "service.ts"
FE->>API : POST /api/service/meetings
API->>Mock : 匹配路由
Mock->>Mock : 冲突检测
Mock-->>API : {code,message,data}
API-->>FE : 返回预订结果
```

图表来源
- [src/mock/service.ts:1-200](file://src/mock/service.ts#L1-L200)

章节来源
- [src/mock/service.ts:1-200](file://src/mock/service.ts#L1-L200)

## 依赖分析
- 运行时依赖：
  - Vite开发服务器用于拦截请求并分发至Mock处理器
  - Node.js环境提供HTTP处理能力
- 内部依赖：
  - 各Mock模块相互独立，通过统一响应结构与路由约定协作
  - 可选内存存储用于跨请求状态保持（如会话、计数器等）

```mermaid
graph TB
Main["应用入口<br/>src/main.ts"] --> ViteCfg["Vite配置<br/>vite.config.ts"]
ViteCfg --> MockAccess["访问控制Mock<br/>src/mock/access.ts"]
ViteCfg --> MockAsset["资产Mock<br/>src/mock/asset.ts"]
ViteCfg --> MockDashboard["仪表盘Mock<br/>src/mock/dashboard.ts"]
ViteCfg --> MockLease["租赁Mock<br/>src/mock/lease.ts"]
ViteCfg --> MockProperty["物业Mock<br/>src/mock/property.ts"]
ViteCfg --> MockService["服务Mock<br/>src/mock/service.ts"]
```

图表来源
- [src/main.ts:1-200](file://src/main.ts#L1-L200)
- [vite.config.ts:1-200](file://vite.config.ts#L1-L200)
- [src/mock/access.ts:1-200](file://src/mock/access.ts#L1-L200)
- [src/mock/asset.ts:1-200](file://src/mock/asset.ts#L1-L200)
- [src/mock/dashboard.ts:1-200](file://src/mock/dashboard.ts#L1-L200)
- [src/mock/lease.ts:1-200](file://src/mock/lease.ts#L1-L200)
- [src/mock/property.ts:1-200](file://src/mock/property.ts#L1-L200)
- [src/mock/service.ts:1-200](file://src/mock/service.ts#L1-L200)

章节来源
- [package.json:1-200](file://package.json#L1-L200)
- [vite.config.ts:1-200](file://vite.config.ts#L1-L200)

## 性能考虑
- 内存占用：Mock数据常驻内存，建议控制数据集规模，避免过大对象影响启动速度。
- 随机生成：使用固定种子确保可复现性，减少不必要的计算开销。
- 延迟模拟：合理设置最小/最大延迟，避免过度拖慢联调效率。
- 缓存策略：对静态资源（如字典、枚举）进行一次性加载与缓存。

[本节为通用指导，不直接分析具体文件]

## 故障排查指南
- 常见问题：
  - 路由未命中：检查请求路径是否与Mock模块定义一致
  - 参数缺失：确认必填字段是否传递，查看错误消息定位问题
  - 状态码异常：核对统一响应结构中code字段含义
  - 跨域问题：确认Vite代理配置是否正确
- 调试技巧：
  - 在浏览器开发者工具Network面板查看请求与响应
  - 在控制台打印关键变量，辅助定位逻辑分支
  - 逐步注释代码块，缩小问题范围

章节来源
- [src/mock/access.ts:1-200](file://src/mock/access.ts#L1-L200)
- [src/mock/asset.ts:1-200](file://src/mock/asset.ts#L1-L200)
- [src/mock/dashboard.ts:1-200](file://src/mock/dashboard.ts#L1-L200)
- [src/mock/lease.ts:1-200](file://src/mock/lease.ts#L1-L200)
- [src/mock/property.ts:1-200](file://src/mock/property.ts#L1-L200)
- [src/mock/service.ts:1-200](file://src/mock/service.ts#L1-L200)

## 结论
本Mock数据服务采用模块化设计，按业务域划分文件，提供统一的响应结构与灵活的模拟规则，能够有效支撑前后端并行开发与联调。通过合理的验证与类型约定，可在不牺牲开发体验的前提下，为后续接入真实后端API奠定坚实基础。

[本节为总结性内容，不直接分析具体文件]

## 附录

### 使用指南（开发环境）
- 启动开发服务器后，前端可直接调用/api/*路径，请求将被Vite转发至Mock处理器。
- 如需切换至真实后端，可通过环境变量或构建配置调整API基础地址。

章节来源
- [src/main.ts:1-200](file://src/main.ts#L1-L200)
- [vite.config.ts:1-200](file://vite.config.ts#L1-L200)

### 数据验证与类型安全
- 建议在Mock层增加参数校验逻辑，对必填字段、数据类型、取值范围进行检查。
- 结合TypeScript定义统一响应类型与业务实体类型，确保前后端契约一致。
- 可使用轻量校验库或自定义校验函数，提高可维护性与可读性。

章节来源
- [src/mock/access.ts:1-200](file://src/mock/access.ts#L1-L200)
- [src/mock/asset.ts:1-200](file://src/mock/asset.ts#L1-L200)
- [src/mock/dashboard.ts:1-200](file://src/mock/dashboard.ts#L1-L200)
- [src/mock/lease.ts:1-200](file://src/mock/lease.ts#L1-L200)
- [src/mock/property.ts:1-200](file://src/mock/property.ts#L1-L200)
- [src/mock/service.ts:1-200](file://src/mock/service.ts#L1-L200)

### 维护与更新指南
- 新增接口：在对应业务模块文件中添加路由与处理逻辑，遵循统一响应结构。
- 修改数据结构：同步更新TypeScript类型定义与前端消费方，避免类型不一致。
- 回归测试：利用浏览器开发者工具或自动化脚本验证接口稳定性。

章节来源
- [src/mock/access.ts:1-200](file://src/mock/access.ts#L1-L200)
- [src/mock/asset.ts:1-200](file://src/mock/asset.ts#L1-L200)
- [src/mock/dashboard.ts:1-200](file://src/mock/dashboard.ts#L1-L200)
- [src/mock/lease.ts:1-200](file://src/mock/lease.ts#L1-L200)
- [src/mock/property.ts:1-200](file://src/mock/property.ts#L1-L200)
- [src/mock/service.ts:1-200](file://src/mock/service.ts#L1-L200)

### 平滑过渡到真实后端
- 步骤一：抽象API调用层，将Mock与真实后端封装在同一接口下。
- 步骤二：通过环境变量切换数据源，默认使用Mock，生产环境指向真实后端。
- 步骤三：逐步替换Mock实现，保留兼容层，确保前端无感知迁移。
- 步骤四：完善错误处理与重试机制，提升系统健壮性。

章节来源
- [src/main.ts:1-200](file://src/main.ts#L1-L200)
- [vite.config.ts:1-200](file://vite.config.ts#L1-L200)
- [package.json:1-200](file://package.json#L1-L200)