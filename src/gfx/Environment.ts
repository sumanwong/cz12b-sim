import * as THREE from 'three'
import { RE, SITE, SHIP, PAD_TABLE_Y, RK } from '../sim/constants'
import { earthTexture, deckTexture, bridgeTexture } from './textures'

function metal(color: number, rough = 0.6) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.3 })
}

export interface Env {
  group: THREE.Group
  ship: THREE.Group
  skyMat: THREE.ShaderMaterial
  skyDome: THREE.Mesh
  stars: THREE.Points
  umbArms: THREE.Group[]
}

export function buildEnvironment(EC: THREE.Vector3): Env {
  const group = new THREE.Group()

  // ============ 地球 ============
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(RE, 96, 64),
    new THREE.MeshStandardMaterial({ map: earthTexture(), roughness: 0.9, metalness: 0 })
  )
  earth.position.copy(EC)
  group.add(earth)

  // 大气辉光壳（Fresnel）
  const glowMat = new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: {},
    vertexShader: `varying vec3 vN; varying vec3 vP;
      void main(){ vN = normalize(normalMatrix*normal); vP = (modelViewMatrix*vec4(position,1.)).xyz;
      gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vN; varying vec3 vP;
      void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(-vP))), 3.0);
      gl_FragColor = vec4(0.35, 0.6, 1.0, f*0.9); }`
  })
  const glow = new THREE.Mesh(new THREE.SphereGeometry(RE + 85000, 64, 48), glowMat)
  glow.position.copy(EC)
  group.add(glow)

  // 局地海面（球冠，避免地球贴图近场像素化）
  const oceanCap = new THREE.Mesh(
    new THREE.SphereGeometry(RE + 30, 128, 48, 0, Math.PI * 2, 0, 0.055),
    new THREE.MeshStandardMaterial({ color: 0x0b3a5e, roughness: 0.35, metalness: 0.25 })
  )
  oceanCap.position.copy(EC)
  group.add(oceanCap)

  // ============ 天空穹顶（着色器）+ 星空 ============
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, transparent: true,
    uniforms: { uFade: { value: 1 }, uSun: { value: new THREE.Vector3(0.4, 0.7, 0.35).normalize() } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position;
      vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = (projectionMatrix*mv).xyww; }`,
    fragmentShader: `varying vec3 vDir; uniform float uFade; uniform vec3 uSun;
      void main(){
        vec3 d = normalize(vDir);
        float h = clamp(d.y*0.5+0.5, 0.0, 1.0);
        vec3 zen = vec3(0.10,0.32,0.72); vec3 hor = vec3(0.62,0.78,0.92);
        vec3 col = mix(hor, zen, pow(h,0.7));
        float s = pow(max(dot(d, uSun),0.0), 260.0);
        col += vec3(1.0,0.95,0.8)*s*2.0;
        gl_FragColor = vec4(col*uFade, uFade);
      }`
  })
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(2.5e6, 32, 24), skyMat)
  skyDome.renderOrder = -10
  group.add(skyDome)

  const starGeo = new THREE.BufferGeometry()
  const N = 3000
  const sp = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(2.2e6)
    sp.set([v.x, v.y, v.z], i * 3)
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3))
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 3000, sizeAttenuation: true, transparent: true, opacity: 0 }))
  stars.renderOrder = -9
  group.add(stars)

  // ============ 发射场 ============
  const site = new THREE.Group()
  // 场坪（海岛）
  const island = new THREE.Mesh(new THREE.CylinderGeometry(2600, 3000, 8, 48), new THREE.MeshStandardMaterial({ color: 0x3f5a35, roughness: 1 }))
  island.position.y = -4
  site.add(island)
  const beach = new THREE.Mesh(new THREE.CylinderGeometry(3000, 3400, 4, 48), new THREE.MeshStandardMaterial({ color: 0xb8a97a, roughness: 1 }))
  beach.position.y = -3.6
  site.add(beach)
  // 混凝土场坪
  const apron = new THREE.Mesh(new THREE.BoxGeometry(300, 0.6, 300), new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.95 }))
  apron.position.y = 0.3
  site.add(apron)

  // 发射台（台面海拔 9.5m）+ 导流槽
  const table = new THREE.Mesh(new THREE.BoxGeometry(22, PAD_TABLE_Y, 22), metal(0x767d85, 0.8))
  table.position.y = PAD_TABLE_Y / 2
  site.add(table)
  // 导流槽：台下开槽 + 双侧斜坡
  const trench = new THREE.Mesh(new THREE.BoxGeometry(10, PAD_TABLE_Y - 0.5, 60), new THREE.MeshStandardMaterial({ color: 0x4a4f55, roughness: 1 }))
  trench.position.set(0, (PAD_TABLE_Y - 0.5) / 2 - 0.2, 0)
  trench.scale.set(1, 0.98, 1)
  const trenchHoleMat = new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 1 })
  for (const s of [-1, 1]) {
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(10, 0.8, 26), trenchHoleMat)
    ramp.position.set(0, 1.4, s * 28)
    ramp.rotation.x = s * 0.12
    site.add(ramp)
  }
  site.add(trench)

  // 勤务塔 + 脐带臂（西侧，臂头贴箭体留 0.6m 间隙）
  const towerMat = metal(0xb8bec6, 0.55)
  const tower = new THREE.Group()
  const towerH = 82
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(9, towerH, 9), towerMat)
  shaft.position.y = towerH / 2 + PAD_TABLE_Y
  tower.add(shaft)
  // 桁架横纹
  const truss = new THREE.Mesh(new THREE.BoxGeometry(9.4, towerH, 9.4),
    new THREE.MeshStandardMaterial({ color: 0x8d949c, roughness: 0.8, wireframe: true }))
  truss.position.copy(shaft.position)
  tower.add(truss)
  tower.position.set(-16, 0, 0)
  site.add(tower)

  const umbArms: THREE.Group[] = []
  const armLen = 16 - RK.dia / 2 - 0.6   // 留间隙不穿模
  for (const hy of [24, 44, 62]) {
    const arm = new THREE.Group()
    arm.position.set(-16 + 4.5, hy + PAD_TABLE_Y, 0)
    const beam = new THREE.Mesh(new THREE.BoxGeometry(armLen - 4.5, 1.4, 2.2), towerMat)
    beam.position.x = (armLen - 4.5) / 2
    arm.add(beam)
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.2, 3.2), metal(0x5b616a))
    head.position.x = armLen - 4.5 + 0.4
    arm.add(head)
    site.add(arm)
    umbArms.push(arm)
  }

  // 4 座避雷塔
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4
    const lt = new THREE.Group()
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.6, 120, 8), metal(0xcfd4da, 0.6))
    pole.position.y = 60
    lt.add(pole)
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.6, 8, 6), metal(0xff5533))
    tip.position.y = 124
    lt.add(tip)
    lt.position.set(Math.cos(a) * 95, 0, Math.sin(a) * 95)
    site.add(lt)
  }

  // 推进剂罐区
  const tankFarm = new THREE.Group()
  for (let i = 0; i < 4; i++) {
    const t = new THREE.Mesh(new THREE.SphereGeometry(7, 20, 14), new THREE.MeshStandardMaterial({ color: 0xf0f4f8, roughness: 0.3, metalness: 0.4 }))
    t.position.set(i * 18, 7, 0)
    tankFarm.add(t)
  }
  tankFarm.position.set(-120, 0, 90)
  site.add(tankFarm)

  // 总装厂房
  const vab = new THREE.Mesh(new THREE.BoxGeometry(60, 90, 55), new THREE.MeshStandardMaterial({ color: 0x3b6fb5, roughness: 0.8 }))
  vab.position.set(-380, 45, -260)
  site.add(vab)
  const vabDoor = new THREE.Mesh(new THREE.BoxGeometry(2, 78, 34), new THREE.MeshStandardMaterial({ color: 0xdde3e9, roughness: 0.7 }))
  vabDoor.position.set(-349, 40, -260)
  site.add(vabDoor)

  group.add(site)

  // ============ 海上回收船 ============
  const ship = new THREE.Group()
  const hullMat = new THREE.MeshStandardMaterial({ color: 0x2e3440, roughness: 0.6, metalness: 0.3 })
  const L = SHIP.len, W = SHIP.wid
  // 主船体
  const hull = new THREE.Mesh(new THREE.BoxGeometry(L * 0.78, 9, W), hullMat)
  hull.position.set(-L * 0.08, 4.5, 0)
  ship.add(hull)
  // 尖船头（棱柱）
  const bowShape = new THREE.Shape()
  bowShape.moveTo(0, -W / 2); bowShape.lineTo(L * 0.30, 0); bowShape.lineTo(0, W / 2); bowShape.closePath()
  const bow = new THREE.Mesh(new THREE.ExtrudeGeometry(bowShape, { depth: 9, bevelEnabled: false }), hullMat)
  bow.rotation.x = Math.PI / 2
  bow.position.set(L * 0.31, 9, 0)
  ship.add(bow)
  // 橙色水线带
  const wl = new THREE.Mesh(new THREE.BoxGeometry(L * 0.80, 1.6, W + 0.4), new THREE.MeshStandardMaterial({ color: 0xe8641e, roughness: 0.5 }))
  wl.position.set(-L * 0.08, 2.2, 0)
  ship.add(wl)
  // 甲板 + 着陆标识
  const deck = new THREE.Mesh(new THREE.BoxGeometry(L * 0.72, 0.7, W * 0.95),
    new THREE.MeshStandardMaterial({ map: deckTexture(), roughness: 0.8 }))
  deck.position.set(-L * 0.10, 9.35, 0)
  ship.add(deck)
  // 驾驶舱（带窗户）
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(10, 8, 16),
    new THREE.MeshStandardMaterial({ map: bridgeTexture(), roughness: 0.6 }))
  bridge.position.set(-L * 0.42, 13.5, 0)
  ship.add(bridge)
  // 雷达塔
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 10, 8), metal(0xd0d5da))
  mast.position.set(-L * 0.42, 22, 0)
  ship.add(mast)
  const radar = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.5, 1.2), metal(0xffffff))
  radar.position.set(-L * 0.42, 27, 0)
  radar.name = 'radar'
  ship.add(radar)
  // 四角着陆灯
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 6, 6), metal(0x666666))
    pole.position.set(sx * L * 0.30 - L * 0.10, 12.5, sz * W * 0.42)
    ship.add(pole)
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.9, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xffcc44, emissive: 0xffaa22, emissiveIntensity: 2.5 }))
    lamp.position.set(sx * L * 0.30 - L * 0.10, 15.6, sz * W * 0.42)
    ship.add(lamp)
  }
  group.add(ship)

  return { group, ship, skyMat, skyDome, stars, umbArms }
}
