import * as THREE from 'three'
import { RK } from '../sim/constants'
import { hullS1Texture, hullS2Texture, interstageTexture, fairingTexture, gridFinTexture } from './textures'

const R = RK.dia / 2          // 2.185
const FR = RK.fairingDia / 2  // 2.6

export interface RocketMeshes {
  coreRoot: THREE.Group          // 物理 core 驱动（堆叠 → 二级）
  s1Group: THREE.Group           // 一级（含级间段）
  s2Assembly: THREE.Group        // 二级 + 整流罩 + 卫星
  satGroup: THREE.Group
  fairingA: THREE.Group; fairingB: THREE.Group
  legs: THREE.Group[]; fins: THREE.Group[]
  panels: THREE.Group[]
  engines1: THREE.Vector3[]      // 一级发动机局部位置
  engines2: THREE.Vector3[]
}

function metal(color: number, rough = 0.55) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.35 })
}

export function buildRocket(): RocketMeshes {
  const coreRoot = new THREE.Group()

  // ================= 一级 =================
  const s1Group = new THREE.Group()
  const s1Tex = hullS1Texture()
  const s1Body = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, RK.s1Len, 40, 1, false),
    new THREE.MeshStandardMaterial({ map: s1Tex, roughness: 0.5, metalness: 0.15 })
  )
  s1Body.position.y = RK.s1Len / 2
  s1Group.add(s1Body)

  // 发动机：1 中心 + 8 环形
  const engines1: THREE.Vector3[] = []
  const bellGeo = new THREE.CylinderGeometry(0.32, 0.62, 1.35, 14, 1, true)
  const bellMat = new THREE.MeshStandardMaterial({ color: 0x2a2d31, roughness: 0.4, metalness: 0.8, side: THREE.DoubleSide })
  const addBell = (x: number, z: number) => {
    const b = new THREE.Mesh(bellGeo, bellMat)
    b.position.set(x, -0.55, z)
    s1Group.add(b)
    engines1.push(new THREE.Vector3(x, -1.2, z))
  }
  addBell(0, 0)
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4
    addBell(Math.cos(a) * 1.45, Math.sin(a) * 1.45)
  }

  // 4 片边条翼
  const strakeMat = metal(0xe8eaee, 0.6)
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.28, 9, 1.0), strakeMat)
    st.position.set(Math.cos(a) * (R + 0.35), 6.5, Math.sin(a) * (R + 0.35))
    st.rotation.y = -a
    s1Group.add(st)
  }

  // 4 条着陆腿（折叠 → 展开）
  const legs: THREE.Group[] = []
  const legMat = metal(0x22262b, 0.5)
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2
    const pivot = new THREE.Group()
    pivot.position.set(Math.cos(a) * R, 7.5, Math.sin(a) * R)
    pivot.rotation.y = -a
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.55, 9.5, 0.22), legMat)
    leg.position.y = -4.75
    pivot.add(leg)
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.2, 10), legMat)
    foot.position.y = -9.4
    pivot.add(foot)
    pivot.rotation.z = 0.04     // 折叠贴体
    pivot.userData.axisA = a
    s1Group.add(pivot)
    legs.push(pivot)
  }

  // 级间段（留在一级）
  const inter = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, RK.interLen, 40, 1, true),
    new THREE.MeshStandardMaterial({ map: interstageTexture(), roughness: 0.7, metalness: 0.3, side: THREE.DoubleSide })
  )
  inter.position.y = RK.s1Len + RK.interLen / 2
  s1Group.add(inter)

  // 4 片栅格舵（级间段顶部，折叠 → 展开）
  const fins: THREE.Group[] = []
  const finTex = gridFinTexture()
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4
    const pivot = new THREE.Group()
    pivot.position.set(Math.cos(a) * R, RK.s1Len + RK.interLen - 0.6, Math.sin(a) * R)
    pivot.rotation.y = -a
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.12, 2.4),
      new THREE.MeshStandardMaterial({ map: finTex, roughness: 0.6, metalness: 0.5 })
    )
    fin.position.x = 0.95
    pivot.add(fin)
    pivot.rotation.z = Math.PI / 2   // 折叠：贴箭体向下
    s1Group.add(pivot)
    fins.push(pivot)
  }
  coreRoot.add(s1Group)

  // ================= 二级组合体 =================
  const s2Assembly = new THREE.Group()
  s2Assembly.position.y = RK.s1Len + RK.interLen

  const s2Body = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, RK.s2Len, 40),
    new THREE.MeshStandardMaterial({ map: hullS2Texture(), roughness: 0.5, metalness: 0.15 })
  )
  s2Body.position.y = RK.s2Len / 2
  s2Assembly.add(s2Body)

  const engines2: THREE.Vector3[] = []
  const bell2Geo = new THREE.CylinderGeometry(0.22, 0.5, 1.1, 12, 1, true)
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4
    const b = new THREE.Mesh(bell2Geo, bellMat)
    b.position.set(Math.cos(a) * 0.95, -0.45, Math.sin(a) * 0.95)
    s2Assembly.add(b)
    engines2.push(new THREE.Vector3(Math.cos(a) * 0.95, -1.0, Math.sin(a) * 0.95))
  }

  // 锥形过渡段（4.37 → 5.2）
  const adapter = new THREE.Mesh(
    new THREE.CylinderGeometry(FR, R, 1.6, 40),
    metal(0xf0f2f5, 0.5)
  )
  adapter.position.y = RK.s2Len + 0.8
  s2Assembly.add(adapter)

  // ================= 整流罩（两半）=================
  const fTex = fairingTexture()
  const fMat = new THREE.MeshStandardMaterial({ map: fTex, roughness: 0.45, metalness: 0.1, side: THREE.DoubleSide })
  const cylLen = RK.fairingLen - 6.5
  const makeHalf = (start: number) => {
    const gp = new THREE.Group()
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(FR, FR, cylLen, 24, 1, true, start, Math.PI), fMat)
    cyl.position.y = cylLen / 2
    gp.add(cyl)
    const nose = new THREE.Mesh(new THREE.ConeGeometry(FR, 6.5, 24, 1, true, start, Math.PI), fMat)
    nose.position.y = cylLen + 3.25
    gp.add(nose)
    gp.position.y = RK.s2Len + 1.6
    return gp
  }
  const fairingA = makeHalf(0)
  const fairingB = makeHalf(Math.PI)
  s2Assembly.add(fairingA, fairingB)

  // ================= 卫星 =================
  const satGroup = new THREE.Group()
  satGroup.position.y = RK.s2Len + 2.2
  const bus = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.8, 2.2), new THREE.MeshStandardMaterial({ color: 0xc9a227, roughness: 0.35, metalness: 0.6 }))
  bus.position.y = 1.4
  satGroup.add(bus)
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 12, 0, Math.PI * 2, 0, 1.2), metal(0xdddddd, 0.3))
  dish.position.set(0, 3.0, 0)
  satGroup.add(dish)
  const panels: THREE.Group[] = []
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x11244f, roughness: 0.25, metalness: 0.7, side: THREE.DoubleSide, emissive: 0x0a1a3a, emissiveIntensity: 0.4 })
  for (const s of [-1, 1]) {
    const pg = new THREE.Group()
    pg.position.set(s * 1.15, 1.4, 0)
    const pm = new THREE.Mesh(new THREE.BoxGeometry(6.5, 1.9, 0.06), panelMat)
    pm.position.x = s * 3.4
    pg.add(pm)
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.12), metal(0x888888))
    arm.position.x = s * 0.4
    pg.add(arm)
    pg.scale.setScalar(0.001)   // 折叠隐藏 scale=0
    satGroup.add(pg)
    panels.push(pg)
  }
  s2Assembly.add(satGroup)

  coreRoot.add(s2Assembly)

  return { coreRoot, s1Group, s2Assembly, satGroup, fairingA, fairingB, legs, fins, panels, engines1, engines2 }
}
