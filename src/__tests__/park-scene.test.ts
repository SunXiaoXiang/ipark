import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'

/**
 * ParkScene 资源释放回归测试
 * 确保组件卸载时 renderer.dispose() 和 controls.dispose() 被调用，
 * 防止 WebGL 资源泄漏。
 */

// —— 共享 spy 实例 ——
const rendererDispose = vi.fn()
const controlsDispose = vi.fn()

// 辅助：创建可 new 的 mock 构造函数
function mockCtor(impl?: (this: any, ...args: any[]) => void) {
  return vi.fn(impl ?? function () {})
}

// —— Mock THREE 核心模块 ——
vi.mock('three', () => {
  const Scene = mockCtor(function (this: any) {
    this.background = null; this.fog = null; this.add = vi.fn()
  })
  const Color = mockCtor(function (this: any, c: string) { this.color = c })
  const Fog = mockCtor(function (this: any) {})
  const PerspectiveCamera = mockCtor(function (this: any) {
    this.position = { set: vi.fn() }
    this.lookAt = vi.fn()
    this.aspect = 1
    this.updateProjectionMatrix = vi.fn()
  })
  const WebGLRenderer = mockCtor(function (this: any) {
    this.domElement = document.createElement('canvas')
    this.setSize = vi.fn()
    this.setPixelRatio = vi.fn()
    this.shadowMap = { enabled: false, type: 0 }
    this.localClippingEnabled = false
    this.render = vi.fn()
    this.dispose = rendererDispose
  })
  const AmbientLight = mockCtor(function (this: any) { this.position = { set: vi.fn() } })
  const DirectionalLight = mockCtor(function (this: any) {
    this.position = { set: vi.fn() }
    this.castShadow = false
    this.shadow = { mapSize: { set: vi.fn() }, camera: { near: 0, far: 0, left: 0, right: 0, top: 0, bottom: 0 } }
  })
  const HemisphereLight = mockCtor(function () {})
  const PlaneGeometry = mockCtor(function () {})
  const BoxGeometry = mockCtor(function () {})
  const EdgesGeometry = mockCtor(function () {})
  const CapsuleGeometry = mockCtor(function () {})
  const RingGeometry = mockCtor(function () {})
  const SphereGeometry = mockCtor(function () {})
  const OctahedronGeometry = mockCtor(function () {})
  const Plane = mockCtor(function (this: any) { this.constant = 0 })
  const Vector3 = mockCtor(function (this: any, x = 0, y = 0, z = 0) {
    this.x = x; this.y = y; this.z = z
  })
  const MeshStandardMaterial = mockCtor(function (this: any) {
    this.opacity = 1; this.emissive = null; this.emissiveIntensity = 0
  })
  const MeshBasicMaterial = mockCtor(function () {})
  const LineBasicMaterial = mockCtor(function () {})
  const Mesh = mockCtor(function (this: any) {
    this.position = { set: vi.fn(), y: 0, copy: vi.fn() }
    this.rotation = { x: 0, y: 0, z: 0 }
    this.castShadow = false
    this.receiveShadow = false
    this.userData = {}
  })
  const Group = mockCtor(function (this: any) {
    this.position = { set: vi.fn(), y: 0 }
    this.visible = true
    this.children = []
    this.add = vi.fn()
    this.userData = {}
  })
  const LineSegments = mockCtor(function (this: any) {
    this.position = { set: vi.fn(), y: 0 }
  })
  const Line = mockCtor(function () {})
  const GridHelper = mockCtor(function (this: any) {
    this.position = { set: vi.fn(), y: 0 }
  })
  const Raycaster = mockCtor(function (this: any) {
    this.setFromCamera = vi.fn()
    this.intersectObjects = vi.fn().mockReturnValue([])
  })
  const Vector2 = mockCtor(function (this: any) { this.x = 0; this.y = 0 })
  const BufferGeometry = mockCtor(function (this: any) {
    this.setFromPoints = vi.fn().mockReturnThis()
  })
  const QuadraticBezierCurve3 = mockCtor(function (this: any) {
    this.getPoints = vi.fn().mockReturnValue([])
    this.getPoint = vi.fn().mockReturnValue({ x: 0, y: 0, z: 0 })
  })

  return {
    Scene, Color, Fog, PerspectiveCamera, WebGLRenderer,
    AmbientLight, DirectionalLight, HemisphereLight,
    PlaneGeometry, BoxGeometry, EdgesGeometry, CapsuleGeometry,
    RingGeometry, SphereGeometry, OctahedronGeometry,
    Plane, Vector3, MeshStandardMaterial, MeshBasicMaterial, LineBasicMaterial,
    Mesh, Group, LineSegments, Line, GridHelper,
    Raycaster, Vector2, BufferGeometry, QuadraticBezierCurve3,
    PCFSoftShadowMap: 2,
    DoubleSide: 2,
  }
})

// —— Mock OrbitControls ——
vi.mock('three/examples/jsm/controls/OrbitControls.js', () => ({
  OrbitControls: vi.fn(function (this: any) {
    this.enableDamping = false
    this.dampingFactor = 0
    this.maxPolarAngle = 0
    this.minDistance = 0
    this.maxDistance = 0
    this.update = vi.fn()
    this.dispose = controlsDispose
  }),
}))

// 必须在 vi.mock 之后导入组件
import ParkScene from '@/components/three/ParkScene.vue'

describe('ParkScene 资源释放', () => {
  beforeEach(() => {
    rendererDispose.mockClear()
    controlsDispose.mockClear()
  })

  it('mount 后 unmount 应调用 renderer.dispose 和 controls.dispose', async () => {
    const wrapper = mount(ParkScene, {
      props: {
        showPeople: true,
        showCars: true,
        showFlow: true,
        showDevices: true,
      },
    })

    // 组件已挂载，Three.js 资源应已初始化
    // 卸载组件
    wrapper.unmount()

    // 关键断言：dispose 必须被调用
    expect(rendererDispose).toHaveBeenCalledTimes(1)
    expect(controlsDispose).toHaveBeenCalledTimes(1)
  })

  it('多次 mount/unmount 循环不应泄漏资源', async () => {
    for (let i = 0; i < 3; i++) {
      rendererDispose.mockClear()
      controlsDispose.mockClear()

      const wrapper = mount(ParkScene)
      wrapper.unmount()

      expect(rendererDispose).toHaveBeenCalledTimes(1)
      expect(controlsDispose).toHaveBeenCalledTimes(1)
    }
  })
})
