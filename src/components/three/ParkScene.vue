<template>
  <div
    ref="containerRef"
    class="three-container"
  />
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { sceneConfig } from '@/mock/space'

const props = defineProps<{
  showPeople?: boolean
  showCars?: boolean
  showFlow?: boolean
  showDevices?: boolean
  selectedBuilding?: string
  explode?: number
  section?: number | null
}>()

const emit = defineEmits<{
  (e: 'select', payload: { type: string; id: string; name: string }): void
}>()

const containerRef = ref<HTMLDivElement>()

let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let renderer: THREE.WebGLRenderer
let controls: OrbitControls
let animationId: number
let raycaster: THREE.Raycaster
let mouse: THREE.Vector2
let clickables: THREE.Object3D[] = []

// 图层组
let peopleGroup: THREE.Group
let carsGroup: THREE.Group
let flowGroup: THREE.Group
let deviceGroup: THREE.Group

// 建筑分层数据（爆炸图/剖切图基础）
interface BuildingData {
  floors: THREE.Mesh[]
  top: THREE.Mesh
  floorHeight: number
}
const buildingData = new Map<string, BuildingData>()
const buildingMaterials = new Map<string, THREE.MeshStandardMaterial>()
const EXPLODE_GAP = 1.6 // 完全爆炸时每层额外间距
let currentExplode = 0
// 剖切平面：normal 朝 -X，constant 控制切口位置（足够大时不剖切）
const clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 1000)

function initScene() {
  if (!containerRef.value) return
  const width = containerRef.value.clientWidth
  const height = containerRef.value.clientHeight

  // 场景
  scene = new THREE.Scene()
  scene.background = new THREE.Color('#0f172a')
  scene.fog = new THREE.Fog('#0f172a', 80, 160)

  // 相机
  camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 500)
  camera.position.set(50, 40, 50)
  camera.lookAt(0, 0, 0)

  // 渲染器
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.localClippingEnabled = true // 启用剖切平面
  containerRef.value.appendChild(renderer.domElement)

  // 控制器
  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.05
  controls.maxPolarAngle = Math.PI / 2.1
  controls.minDistance = 20
  controls.maxDistance = 120

  // 光照
  const ambientLight = new THREE.AmbientLight('#ffffff', 0.4)
  scene.add(ambientLight)

  const dirLight = new THREE.DirectionalLight('#ffffff', 0.8)
  dirLight.position.set(30, 50, 20)
  dirLight.castShadow = true
  dirLight.shadow.mapSize.set(2048, 2048)
  dirLight.shadow.camera.near = 1
  dirLight.shadow.camera.far = 150
  dirLight.shadow.camera.left = -60
  dirLight.shadow.camera.right = 60
  dirLight.shadow.camera.top = 60
  dirLight.shadow.camera.bottom = -60
  scene.add(dirLight)

  const hemiLight = new THREE.HemisphereLight('#87ceeb', '#362907', 0.3)
  scene.add(hemiLight)

  // 射线
  raycaster = new THREE.Raycaster()
  mouse = new THREE.Vector2()

  // 构建场景
  createGround()
  createBuildings()
  createRoads()
  createPeople()
  createCars()
  createFlowLines()
  createDevices()

  // 事件
  renderer.domElement.addEventListener('click', onMouseClick)
  window.addEventListener('resize', onResize)

  animate()
}

function createGround() {
  // 地面
  const groundGeo = new THREE.PlaneGeometry(120, 100)
  const groundMat = new THREE.MeshStandardMaterial({
    color: '#1a2332',
    roughness: 0.9,
    metalness: 0.1,
  })
  const ground = new THREE.Mesh(groundGeo, groundMat)
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)

  // 网格辅助
  const gridHelper = new THREE.GridHelper(120, 60, '#2d3748', '#1e293b')
  gridHelper.position.y = 0.01
  scene.add(gridHelper)

  // 园区边界
  const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(100, 0.1, 80))
  const borderMat = new THREE.LineBasicMaterial({ color: '#3b82f6', transparent: true, opacity: 0.4 })
  const border = new THREE.LineSegments(borderGeo, borderMat)
  border.position.y = 0.05
  scene.add(border)
}

function createBuildings() {
  buildingData.clear()
  buildingMaterials.clear()
  sceneConfig.buildings.forEach((b) => {
    const group = new THREE.Group()
    group.position.set(b.x, 0, b.z)
    const floorHeight = b.height / b.floors

    // 整栋楼共享一个材质（便于统一高亮/剖切）
    const mat = new THREE.MeshStandardMaterial({
      color: b.color,
      roughness: 0.3,
      metalness: 0.6,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
      clipShadows: true,
    })
    buildingMaterials.set(b.id, mat)

    // 逐层生成独立 mesh（爆炸图基础）
    const floors: THREE.Mesh[] = []
    const slabH = floorHeight * 0.82 // 层间留缝，增强立体感
    for (let i = 0; i < b.floors; i++) {
      const geo = new THREE.BoxGeometry(b.width, slabH, b.depth)
      const mesh = new THREE.Mesh(geo, mat)
      const baseY = floorHeight / 2 + i * floorHeight
      mesh.position.y = baseY
      mesh.castShadow = true
      mesh.receiveShadow = true
      mesh.userData = { type: 'building', id: b.id, name: b.name, floorIndex: i, baseY }
      group.add(mesh)
      floors.push(mesh)
      clickables.push(mesh)
    }

    // 顶部发光（跟随顶层爆炸位移）
    const topGeo = new THREE.BoxGeometry(b.width + 0.3, 0.2, b.depth + 0.3)
    const topMat = new THREE.MeshBasicMaterial({ color: b.color, transparent: true, opacity: 0.6 })
    const top = new THREE.Mesh(topGeo, topMat)
    top.position.y = b.height + 0.1
    group.add(top)

    buildingData.set(b.id, { floors, top, floorHeight })
    scene.add(group)
  })
}

// 爆炸图：按层序号向上偏移，顶部发光体跟随顶层
function applyExplode() {
  buildingData.forEach((data) => {
    data.floors.forEach((mesh) => {
      const { floorIndex, baseY } = mesh.userData
      mesh.position.y = baseY + floorIndex * currentExplode * EXPLODE_GAP
    })
    const topFloor = data.floors[data.floors.length - 1]
    data.top.position.y = topFloor.position.y + data.floorHeight / 2 + 0.1
  })
}

// 缓动逼近目标爆炸系数
function updateExplode() {
  const target = props.explode ?? 0
  if (Math.abs(currentExplode - target) > 0.001) {
    currentExplode += (target - currentExplode) * 0.08
    applyExplode()
  }
}

function createRoads() {
  sceneConfig.roads.forEach((road) => {
    const [start, end] = road.points
    const points = [
      new THREE.Vector3(start[0], 0.05, start[1]),
      new THREE.Vector3(end[0], 0.05, end[1]),
    ]
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    const mat = new THREE.LineBasicMaterial({ color: '#475569', linewidth: 2 })
    const line = new THREE.Line(geo, mat)
    scene.add(line)

    // 路面
    const dx = end[0] - start[0]
    const dz = end[1] - start[1]
    const len = Math.sqrt(dx * dx + dz * dz)
    const roadGeo = new THREE.PlaneGeometry(len, 3)
    const roadMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.8 })
    const roadMesh = new THREE.Mesh(roadGeo, roadMat)
    roadMesh.rotation.x = -Math.PI / 2
    roadMesh.position.set((start[0] + end[0]) / 2, 0.02, (start[1] + end[1]) / 2)
    if (dz !== 0) roadMesh.rotation.z = Math.PI / 2
    scene.add(roadMesh)
  })
}

function createPeople() {
  peopleGroup = new THREE.Group()
  sceneConfig.people.forEach((p) => {
    const group = new THREE.Group()
    // 身体
    const bodyGeo = new THREE.CapsuleGeometry(0.4, 1.2, 4, 8)
    const bodyMat = new THREE.MeshStandardMaterial({ color: '#38bdf8' })
    const body = new THREE.Mesh(bodyGeo, bodyMat)
    body.position.y = 1.2
    body.castShadow = true
    group.add(body)
    // 光环
    const ringGeo = new THREE.RingGeometry(0.6, 0.8, 16)
    const ringMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.5, side: THREE.DoubleSide })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = -Math.PI / 2
    ring.position.y = 0.1
    group.add(ring)

    group.position.set(p.x, 0, p.z)
    group.userData = { type: 'people', id: p.label, name: p.label }
    peopleGroup.add(group)
    clickables.push(body)
    body.userData = { type: 'people', id: p.label, name: p.label }
  })
  scene.add(peopleGroup)
}

function createCars() {
  carsGroup = new THREE.Group()
  sceneConfig.cars.forEach((c) => {
    const group = new THREE.Group()
    // 车身
    const bodyGeo = new THREE.BoxGeometry(2.5, 1, 1.2)
    const bodyMat = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.4, metalness: 0.5 })
    const body = new THREE.Mesh(bodyGeo, bodyMat)
    body.position.y = 0.7
    body.castShadow = true
    group.add(body)
    // 车顶
    const topGeo = new THREE.BoxGeometry(1.4, 0.7, 1)
    const topMat = new THREE.MeshStandardMaterial({ color: '#fb923c', roughness: 0.3 })
    const top = new THREE.Mesh(topGeo, topMat)
    top.position.y = 1.4
    group.add(top)

    group.position.set(c.x, 0, c.z)
    group.userData = { type: 'car', id: c.label, name: c.label }
    carsGroup.add(group)
    clickables.push(body)
    body.userData = { type: 'car', id: c.label, name: c.label }
  })
  scene.add(carsGroup)
}

function createFlowLines() {
  flowGroup = new THREE.Group()
  sceneConfig.flowLines.forEach((f) => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(f.from[0], 0.5, f.from[1]),
      new THREE.Vector3((f.from[0] + f.to[0]) / 2, 3, (f.from[1] + f.to[1]) / 2),
      new THREE.Vector3(f.to[0], 0.5, f.to[1])
    )
    const points = curve.getPoints(30)
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    const mat = new THREE.LineBasicMaterial({ color: f.color, transparent: true, opacity: 0.7 })
    const line = new THREE.Line(geo, mat)
    flowGroup.add(line)

    // 流动粒子
    const dotGeo = new THREE.SphereGeometry(0.3, 8, 8)
    const dotMat = new THREE.MeshBasicMaterial({ color: f.color })
    const dot = new THREE.Mesh(dotGeo, dotMat)
    dot.userData = { curve, t: Math.random() }
    flowGroup.add(dot)
  })
  scene.add(flowGroup)
}

function createDevices() {
  deviceGroup = new THREE.Group()
  // 在建筑顶部放置设备标识
  sceneConfig.buildings.forEach((b) => {
    const geo = new THREE.OctahedronGeometry(0.8)
    const mat = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#ef4444', emissiveIntensity: 0.3 })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(b.x, b.height + 1.5, b.z)
    mesh.userData = { type: 'device', id: `device-${b.id}`, name: `${b.name} 设备` }
    deviceGroup.add(mesh)
    clickables.push(mesh)
  })
  scene.add(deviceGroup)
}

function onMouseClick(event: MouseEvent) {
  if (!containerRef.value) return
  const rect = containerRef.value.getBoundingClientRect()
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

  raycaster.setFromCamera(mouse, camera)
  const intersects = raycaster.intersectObjects(clickables, false)
  if (intersects.length > 0) {
    const obj = intersects[0].object
    if (obj.userData.type) {
      emit('select', { type: obj.userData.type, id: obj.userData.id, name: obj.userData.name })
    }
  }
}

function onResize() {
  if (!containerRef.value) return
  const width = containerRef.value.clientWidth
  const height = containerRef.value.clientHeight
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height)
}

let _time = 0
let firstFrameRendered = false
function animate() {
  animationId = requestAnimationFrame(animate)
  _time += 0.016
  controls.update()

  // 爆炸图缓动
  updateExplode()

  // 动线粒子流动
  if (flowGroup) {
    flowGroup.children.forEach((child) => {
      if (child.userData.curve) {
        child.userData.t += 0.005
        if (child.userData.t > 1) child.userData.t = 0
        const pos = child.userData.curve.getPoint(child.userData.t)
        child.position.copy(pos)
      }
    })
  }

  // 设备旋转
  if (deviceGroup) {
    deviceGroup.children.forEach((child) => {
      child.rotation.y += 0.02
    })
  }

  renderer.render(scene, camera)

  // 首帧渲染完成标记（供自动化冒烟检查 scripts/smoke-3d.mjs 断言）
  if (!firstFrameRendered) {
    firstFrameRendered = true
    containerRef.value?.setAttribute('data-scene-ready', 'true')
  }
}

// 图层显隐
watch(() => props.showPeople, (val) => { if (peopleGroup) peopleGroup.visible = val !== false })
watch(() => props.showCars, (val) => { if (carsGroup) carsGroup.visible = val !== false })
watch(() => props.showFlow, (val) => { if (flowGroup) flowGroup.visible = val !== false })
watch(() => props.showDevices, (val) => { if (deviceGroup) deviceGroup.visible = val !== false })

// 选中建筑高亮（按整栋楼材质统一处理）
watch(() => props.selectedBuilding, (id) => {
  buildingMaterials.forEach((mat, bid) => {
    if (bid === id) {
      mat.opacity = 1
      mat.emissive = new THREE.Color('#ffffff')
      mat.emissiveIntensity = 0.15
    } else {
      mat.opacity = id ? 0.4 : 0.85
      mat.emissiveIntensity = 0
    }
  })
})

// 剖切图：section 为切口 X 坐标，null 表示关闭
watch(() => props.section, (val) => {
  clipPlane.constant = val == null ? 1000 : val
}, { immediate: true })

onMounted(() => { initScene() })

onBeforeUnmount(() => {
  cancelAnimationFrame(animationId)
  renderer?.dispose()
  controls?.dispose()
  if (containerRef.value && renderer) {
    containerRef.value.removeChild(renderer.domElement)
  }
})
</script>

<style scoped lang="scss">
.three-container {
  width: 100%;
  height: 100%;
  min-height: 500px;
  border-radius: 8px;
  overflow: hidden;
}
</style>
