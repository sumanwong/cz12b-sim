import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { Sim } from '../sim/Simulation'
import { RK, RE, SHIP, G0 } from '../sim/constants'
import { atmo, P0 } from '../sim/atmo'
import { buildRocket, RocketMeshes } from './Rocket'
import { buildEnvironment, Env } from './Environment'
import { ParticleSystem, makePlume, Trail, makeGlowSprite, makeShockCone } from './Effects'
import { publish, Snap } from '../store'
import { audio } from '../audio'

const V3 = THREE.Vector3

export class World {
  sim = new Sim()
  renderer!: THREE.WebGLRenderer
  scene = new THREE.Scene()
  cam = new THREE.PerspectiveCamera(50, 1, 0.5, 4e7)
  pipCam = new THREE.PerspectiveCamera(42, 16 / 9, 0.5, 4e7)
  controls!: OrbitControls
  canvas!: HTMLCanvasElement

  rk!: RocketMeshes
  env!: Env
  s1Root = new THREE.Group()
  satRoot = new THREE.Group()

  plumes1: { mesh: THREE.Mesh; mat: THREE.ShaderMaterial }[] = []
  plumes2: { mesh: THREE.Mesh; mat: THREE.ShaderMaterial }[] = []
  padFire!: ParticleSystem
  padSmoke!: ParticleSystem
  steam!: ParticleSystem
  trailSmoke!: ParticleSystem
  dust!: ParticleSystem
  trailS1 = new Trail(0xff8833)
  trailS2 = new Trail(0x44aaff)
  orbitLineDone = false
  reGlow = makeGlowSprite(0xff7733)
  shock = makeShockCone()
  fairingKin: { g: THREE.Group; vel: THREE.Vector3; rotAxis: THREE.Vector3; born: number }[] = []

  camMode: 'auto' | 's1' | 's2' | 'pad' | 'free' = 'auto'
  warpManual = 1
  warpAuto = true
  skipTarget = -1
  wheelScale = 1
  prevSide = new THREE.Vector3(0, 0, 1)
  prevSidePip = new THREE.Vector3(0, 0, -1)
  camPosSm = new THREE.Vector3()
  camInit = false
  shakeAmp = 0
  evSeen = 0
  lastT = 0
  pubNext = 0
  raf = 0

  init(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, logarithmicDepthBuffer: true })
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    this.scene.background = new THREE.Color(0x000005)

    // 光照
    const sun = new THREE.DirectionalLight(0xfff4e0, 2.4)
    sun.position.set(3e5, 5e5, 2.4e5)
    this.scene.add(sun)
    this.scene.add(new THREE.HemisphereLight(0xbfd8ff, 0x2f3d4a, 0.75))
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.22))

    // 环境 & 火箭
    this.env = buildEnvironment(this.sim.EC)
    this.scene.add(this.env.group)
    this.rk = buildRocket()
    this.rk.coreRoot.position.copy(this.sim.core.pos)
    this.scene.add(this.rk.coreRoot)
    this.scene.add(this.s1Root, this.satRoot)

    // 羽流
    for (const p of this.rk.engines1) {
      const pl = makePlume(0.62)
      pl.mesh.position.copy(p)
      this.rk.s1Group.add(pl.mesh)
      this.plumes1.push(pl)
    }
    for (const p of this.rk.engines2) {
      const pl = makePlume(0.5)
      pl.mesh.position.copy(p)
      this.rk.s2Assembly.add(pl.mesh)
      this.plumes2.push(pl)
    }

    // 粒子系统
    this.padFire = new ParticleSystem(3000, { colorA: new THREE.Color(1, 0.85, 0.4), colorB: new THREE.Color(1, 0.25, 0.05), additive: true, gravity: 6, grow: 2.5 })
    this.padSmoke = new ParticleSystem(4000, { colorA: new THREE.Color(0.85, 0.82, 0.8), colorB: new THREE.Color(0.55, 0.55, 0.58), gravity: 2.5, grow: 4, opacity: 0.5 })
    this.steam = new ParticleSystem(2000, { colorA: new THREE.Color(1, 1, 1), colorB: new THREE.Color(0.9, 0.93, 0.97), gravity: 1.5, grow: 3.5, opacity: 0.45 })
    this.trailSmoke = new ParticleSystem(5000, { colorA: new THREE.Color(0.95, 0.95, 0.98), colorB: new THREE.Color(0.75, 0.78, 0.85), gravity: 0.4, grow: 6, opacity: 0.4 })
    this.dust = new ParticleSystem(1500, { colorA: new THREE.Color(0.9, 0.88, 0.8), colorB: new THREE.Color(0.6, 0.6, 0.6), gravity: -2, grow: 3, opacity: 0.5 })
    this.scene.add(this.padFire.points, this.padSmoke.points, this.steam.points, this.trailSmoke.points, this.dust.points)
    this.scene.add(this.trailS1.line, this.trailS2.line)
    this.scene.add(this.reGlow, this.shock)

    // 自由视角
    this.controls = new OrbitControls(this.cam, canvas)
    this.controls.enabled = false
    this.controls.maxDistance = 2e6

    canvas.addEventListener('wheel', (e) => {
      if (this.camMode === 'free') return
      this.wheelScale = THREE.MathUtils.clamp(this.wheelScale * (e.deltaY > 0 ? 1.12 : 0.9), 0.25, 10)
    }, { passive: true })

    this.cam.position.set(120, 60, 120)
    this.cam.lookAt(0, 36, 0)
    this.lastT = performance.now()
    this.loop()
  }

  start() { audio.init(); this.sim.start() }
  setCamMode(m: any) {
    this.camMode = m
    this.controls.enabled = (m === 'free')
    if (m === 'free') {
      const c = this.mainBodyPos()
      this.controls.target.copy(c)
    }
  }
  setWarp(n: number) { this.warpManual = n; this.warpAuto = false }
  setAuto() { this.warpAuto = true }
  skip() { this.skipTarget = this.sim.events.length }
  toggleMute() { audio.muted = !audio.muted }

  // ---------- 主循环 ----------
  loop = () => {
    this.raf = requestAnimationFrame(this.loop)
    const now = performance.now()
    let dt = Math.min((now - this.lastT) / 1000, 0.05)
    this.lastT = now

    let warp = this.warpAuto ? this.sim.autoWarp() : this.warpManual
    if (this.skipTarget >= 0) {
      if (this.sim.events.length > this.skipTarget) { this.skipTarget = -1 }
      else warp = 32
    }
    let simAdv = 0
    if (this.sim.running) {
      let simDt = dt * warp
      const maxStep = this.sim.needFineDt() ? 0.005 : 0.02
      let n = Math.min(Math.ceil(simDt / maxStep), 600)
      const h = simDt / Math.max(n, 1)
      for (let i = 0; i < n; i++) this.sim.step(h)
      simAdv = simDt
    }

    this.handleEvents()
    this.syncVisuals(simAdv, dt)
    this.updateCamera(dt, warp)
    this.render()
    this.publishSnap(now, warp)
  }

  mainBodyKey(): 'core' | 's1' | 'sat' {
    const s = this.sim
    if (this.camMode === 's1' && s.s1) return 's1'
    if (this.camMode === 's2') return 'core'
    if (this.camMode === 'auto' || this.camMode === 'pad' || this.camMode === 'free') {
      if (s.s1) {
        const ph = s.s1.phase
        if (ph === 'BOOSTBACK' || ph === 'ENTRY' || ph === 'LANDING') return 's1'
        if (ph === 'DESCENT' && s.s1.alt < 18000) return 's1'
        if ((ph === 'LANDED' || ph === 'FAILED') && !s.sat) return 's1'
      }
      if (s.sat && s.missionDone) return 'sat'
      return 'core'
    }
    return 'core'
  }
  bodyOf(k: string) { return k === 's1' ? this.sim.s1! : k === 'sat' ? this.sim.sat! : this.sim.core }
  centerOffset(k: string) {
    if (k === 's1') return 21
    if (k === 'sat') return 2
    return this.sim.s1Attached ? 35 : (this.sim.fairingOn ? 15 : 8)
  }
  baseDist(k: string) {
    if (k === 's1') return 95
    if (k === 'sat') return 26
    return this.sim.s1Attached ? 150 : 80
  }
  mainBodyPos() {
    const k = this.mainBodyKey()
    const b = this.bodyOf(k)
    const axis = new THREE.Vector3(0, 1, 0).applyQuaternion(b.quat)
    return b.pos.clone().addScaledVector(axis, this.centerOffset(k))
  }

  // ---------- 事件响应（震动/音效）----------
  handleEvents() {
    const evs = this.sim.events
    while (this.evSeen < evs.length) {
      const e = evs[this.evSeen++]
      audio.blip(e.good === false ? 300 : 880)
      if (e.text.includes('点火')) this.shakeAmp = Math.max(this.shakeAmp, 1.1)
      if (e.text.includes('起飞')) this.shakeAmp = Math.max(this.shakeAmp, 1.6)
      if (e.text.includes('触地') || e.text.includes('硬着陆')) {
        this.shakeAmp = Math.max(this.shakeAmp, 2.6)
        // 甲板扬尘
        const b = this.sim.s1
        if (b) for (let i = 0; i < 60; i++) {
          const a = Math.random() * Math.PI * 2
          this.dust.emit(this.sim.t, b.pos, new THREE.Vector3(Math.cos(a) * 14, 2, Math.sin(a) * 14), 2.5, 6, 3, 6)
        }
      }
    }
  }

  // ---------- 视觉同步 ----------
  syncVisuals(simAdv: number, dt: number) {
    const s = this.sim
    const c = s.core

    // core
    this.rk.coreRoot.position.copy(c.pos)
    this.rk.coreRoot.quaternion.copy(c.quat)

    // 分离
    if (s.s1 && this.rk.s1Group.parent === this.rk.coreRoot) {
      this.rk.coreRoot.remove(this.rk.s1Group)
      this.s1Root.add(this.rk.s1Group)
      this.rk.s2Assembly.position.y = 0
    }
    if (s.s1) {
      this.s1Root.position.copy(s.s1.pos)
      this.s1Root.quaternion.copy(s.s1.quat)
    }

    // 整流罩分离动力学（视觉）
    if (s.fairingSepped && this.rk.fairingA.parent === this.rk.s2Assembly) {
      for (const [half, side] of [[this.rk.fairingA, 1], [this.rk.fairingB, -1]] as [THREE.Group, number][]) {
        const wp = new THREE.Vector3(), wq = new THREE.Quaternion()
        half.getWorldPosition(wp); half.getWorldQuaternion(wq)
        this.rk.s2Assembly.remove(half)
        this.scene.add(half)
        half.position.copy(wp); half.quaternion.copy(wq)
        const sideDir = new THREE.Vector3(side, 0, 0).applyQuaternion(wq)
        this.fairingKin.push({ g: half, vel: c.vel.clone().addScaledVector(sideDir, 5), rotAxis: new THREE.Vector3(0, 0, side).applyQuaternion(wq), born: s.t })
      }
    }
    for (let i = this.fairingKin.length - 1; i >= 0; i--) {
      const f = this.fairingKin[i]
      const up = f.g.position.clone().sub(s.EC).normalize()
      f.vel.addScaledVector(up, -9.2 * simAdv)
      f.g.position.addScaledVector(f.vel, simAdv)
      f.g.rotateOnWorldAxis(f.rotAxis, 0.35 * simAdv)
      if (s.t - f.born > 60) { this.scene.remove(f.g); this.fairingKin.splice(i, 1) }
    }

    // 卫星
    if (s.sat && this.rk.satGroup.parent === this.rk.s2Assembly) {
      this.rk.s2Assembly.remove(this.rk.satGroup)
      this.satRoot.add(this.rk.satGroup)
      this.rk.satGroup.position.set(0, 0, 0)
    }
    if (s.sat) {
      this.satRoot.position.copy(s.sat.pos)
      this.satRoot.quaternion.copy(s.sat.quat)
    }
    // 太阳能板展开 0→1
    if (s.panelStart > 0) {
      const k = THREE.MathUtils.clamp((s.t - s.panelStart) / 7, 0.001, 1)
      for (const p of this.rk.panels) p.scale.setScalar(k)
    }

    // 着陆腿 / 栅格舵
    for (const leg of this.rk.legs) {
      const tgt = s.legsOut ? -1.05 : 0.04
      leg.rotation.z += (tgt - leg.rotation.z) * Math.min(1, dt * 2.2)
    }
    for (const fin of this.rk.fins) {
      const tgt = s.finsOut ? 0 : Math.PI / 2
      fin.rotation.z += (tgt - fin.rotation.z) * Math.min(1, dt * 2.0)
    }
    // 脐带臂摆开
    if (s.t > -0.2) {
      for (const arm of this.env.umbArms) arm.rotation.y += (-1.25 - arm.rotation.y) * Math.min(1, dt * 1.4)
    }

    // 回收船（跟随 + 球面贴合）
    const dirv = new THREE.Vector3(s.ship.x, RE, s.ship.z).normalize()
    const shipPos = s.EC.clone().addScaledVector(dirv, RE)
    this.env.ship.position.copy(shipPos)
    this.env.ship.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirv)
    const radar = this.env.ship.getObjectByName('radar')
    if (radar) radar.rotation.y += dt * 1.5

    // ---------- 羽流 ----------
    const setPlumes = (plumes: any[], thr: number, alt: number, active: (i: number) => boolean, lenBase: number) => {
      const { p } = atmo(alt)
      const expand = THREE.MathUtils.clamp(1 + 2.6 * (1 - p / P0), 1, 3.4)
      for (let i = 0; i < plumes.length; i++) {
        const on = active(i) && thr > 0.02
        plumes[i].mesh.visible = on
        if (on) {
          plumes[i].mat.uniforms.uThr.value = thr
          plumes[i].mat.uniforms.uTime.value = performance.now() / 1000
          plumes[i].mat.uniforms.uExpand.value = expand
          plumes[i].mesh.scale.set(1, lenBase * thr * (0.7 + expand * 0.45), 1)
        }
      }
    }
    if (s.s1Attached) {
      setPlumes(this.plumes1, c.throttle, c.alt, () => true, 9)
    } else if (s.s1) {
      const b = s.s1
      const lit = new Set([0, 1, 5])   // 中心 + 对置 2 台
      setPlumes(this.plumes1, b.throttle, b.alt, (i) => lit.has(i), 8)
    }
    setPlumes(this.plumes2, s.s1Attached ? 0 : c.throttle, c.alt, () => true, 7)

    // ---------- 地面粒子 ----------
    const t = s.t
    if (s.running) {
      // 喷水降温蒸汽 T-6
      if (t > -6 && t < 4) {
        for (let i = 0; i < 6; i++)
          this.steam.emit(t, new THREE.Vector3((Math.random() - 0.5) * 16, 6, (Math.random() - 0.5) * 16), new THREE.Vector3((Math.random() - 0.5) * 10, 3, (Math.random() - 0.5) * 10), 5, 8, 4, 3)
      }
      // 点火明火 + 浓烟（导流槽两侧喷出）
      if (t > -3 && c.alt < 220 && c.throttle > 0.05) {
        const inten = c.throttle
        for (let i = 0; i < 10 * inten; i++) {
          const sz = Math.random() > 0.5 ? 1 : -1
          const speed = 22 + Math.random() * 26
          this.padFire.emit(t, new THREE.Vector3((Math.random() - 0.5) * 6, 1.5, sz * (14 + Math.random() * 10)),
            new THREE.Vector3((Math.random() - 0.5) * 8, 4 + Math.random() * 7, sz * speed), 1.3, 7, 2, 4)
          this.padSmoke.emit(t, new THREE.Vector3((Math.random() - 0.5) * 8, 2, sz * (20 + Math.random() * 16)),
            new THREE.Vector3((Math.random() - 0.5) * 12, 6 + Math.random() * 9, sz * speed * 1.15), 7, 12, 4, 8)
        }
      }
      // 上升尾迹烟
      if (c.throttle > 0.05 && s.s1Attached && c.alt > 120 && c.alt < 32000) {
        const base = c.pos.clone()
        for (let i = 0; i < 3; i++)
          this.trailSmoke.emit(t, base, new THREE.Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6), 14, 10, 6, 2)
      }
    }
    this.padFire.tick(t); this.padSmoke.tick(t); this.steam.tick(t); this.trailSmoke.tick(t); this.dust.tick(t)

    // ---------- 再入辉光 ----------
    if (s.s1 && s.s1.q > 4000 && s.s1.vmag > 700 && (s.s1.phase === 'DESCENT' || s.s1.phase === 'ENTRY')) {
      const b = s.s1
      this.reGlow.visible = true
      this.reGlow.position.copy(b.pos)
      const inten = THREE.MathUtils.clamp(b.q * (b.vmag - 600) / 3.2e7, 0, 0.85)
      ;(this.reGlow.material as THREE.SpriteMaterial).opacity = inten
      this.reGlow.scale.setScalar(30 + inten * 60)
    } else this.reGlow.visible = false

    // ---------- 音爆冷凝锥 ----------
    const nearSonic = c.mach > 0.94 && c.mach < 1.14 && c.q > 6000 && s.s1Attached
    if (nearSonic) {
      this.shock.visible = true
      const axis = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quat)
      this.shock.position.copy(c.pos).addScaledVector(axis, RK.totalLen + 2)
      this.shock.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), c.vel.clone().normalize())
      const w = 1 - Math.abs(c.mach - 1.04) / 0.1
      ;(this.shock.material as THREE.MeshBasicMaterial).opacity = Math.max(0, w) * 0.3
    } else this.shock.visible = false

    // ---------- 轨迹线 ----------
    if (s.running && s.t > 0) {
      if (s.s1) {
        this.trailS1.push(s.s1.pos.clone(), 60)
        this.trailS2.push(c.pos.clone(), 120)
      } else {
        this.trailS1.push(c.pos.clone(), 40)
      }
    }
    // 轨道线（SECO-2 后）
    if (s.orbitFinal && !this.orbitLineDone) {
      this.orbitLineDone = true
      const el = s.orbitFinal
      const eN = el.eVec.clone().normalize()
      const hN = el.hVec.clone().normalize()
      const pN = hN.clone().cross(eN)
      const pts: THREE.Vector3[] = []
      const pSemi = el.a * (1 - el.e * el.e)
      for (let i = 0; i <= 256; i++) {
        const nu = i / 256 * Math.PI * 2
        const r = pSemi / (1 + el.e * Math.cos(nu))
        pts.push(s.EC.clone().addScaledVector(eN, r * Math.cos(nu)).addScaledVector(pN, r * Math.sin(nu)))
      }
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0x33ffcc, transparent: true, opacity: 0.7 }))
      line.frustumCulled = false
      this.scene.add(line)
    }

    // ---------- 天空 / 星空 ----------
    const camAlt = Math.max(0, this.cam.position.distanceTo(s.EC) - RE)
    const fade = Math.exp(-camAlt / 15000)
    this.env.skyMat.uniforms.uFade.value = fade
    this.env.skyDome.position.copy(this.cam.position)
    ;(this.env.stars.material as THREE.PointsMaterial).opacity = 1 - fade
    this.env.stars.position.copy(this.cam.position)

    // 音频
    let rumble = 0
    if (c.throttle > 0) rumble += c.throttle * 0.5
    if (s.s1 && s.s1.throttle > 0) rumble += s.s1.throttle * 0.35
    const d = this.cam.position.distanceTo(this.mainBodyPos())
    audio.setRumble(rumble * THREE.MathUtils.clamp(300 / Math.max(d, 50), 0.15, 1))
  }

  // ---------- 相机 ----------
  trackCam(cam: THREE.PerspectiveCamera, key: string, prevSide: THREE.Vector3, dist: number, smooth: boolean, dt: number) {
    const b = this.bodyOf(key)
    if (!b) return
    const axis = new THREE.Vector3(0, 1, 0).applyQuaternion(b.quat)
    const center = b.pos.clone().addScaledVector(axis, this.centerOffset(key))
    const zen = b.pos.clone().sub(this.sim.EC).normalize()
    // 侧向：垂直于（箭体纵轴 × 当地天顶）平面 → 正侧面构图
    let side = axis.clone().cross(zen)
    if (side.lengthSq() < 0.03) side = prevSide.clone()
    else side.normalize()
    if (side.dot(prevSide) < 0) side.negate()   // 半球连续防翻转
    prevSide.copy(side)

    const target = center.clone().addScaledVector(side, dist).addScaledVector(zen, dist * 0.16)
    if (smooth && this.camInit) {
      this.camPosSm.lerp(target, 1 - Math.exp(-dt * 6))
      cam.position.copy(this.camPosSm)
    } else {
      cam.position.copy(target)
      if (smooth) { this.camPosSm.copy(target); this.camInit = true }
    }
    cam.up.copy(zen)
    cam.lookAt(center)
  }

  updateCamera(dt: number, _warp: number) {
    // FOV 屏幕比例自适应（每帧核对画布尺寸）
    const rect = this.canvas.getBoundingClientRect()
    const w = Math.max(rect.width, 1), h = Math.max(rect.height, 1)
    const pw = Math.round(w * Math.min(devicePixelRatio, 2)), ph = Math.round(h * Math.min(devicePixelRatio, 2))
    if (this.canvas.width !== pw || this.canvas.height !== ph) this.renderer.setSize(w, h, false)
    const aspect = w / h
    this.cam.aspect = aspect
    this.cam.fov = aspect < 1.2 ? THREE.MathUtils.clamp(50 / aspect * 0.85, 46, 100) : 50
    this.cam.updateProjectionMatrix()

    const mainKey = this.mainBodyKey()
    if (this.camMode === 'free') {
      this.controls.target.lerp(this.mainBodyPos(), 0.06)
      this.controls.update()
    } else if (this.camMode === 'pad') {
      this.cam.up.set(0, 1, 0)
      this.cam.position.set(175, 22, 120)   // 发射台东侧固定机位
      this.cam.lookAt(this.mainBodyPos())
    } else {
      this.trackCam(this.cam, mainKey, this.prevSide, this.baseDist(mainKey) * this.wheelScale, true, dt)
    }

    // 相机震动
    if (this.shakeAmp > 0.01) {
      this.shakeAmp *= Math.exp(-dt * 2.2)
      const s = this.shakeAmp
      this.cam.position.add(new THREE.Vector3((Math.random() - 0.5) * s, (Math.random() - 0.5) * s, (Math.random() - 0.5) * s))
    }
    const c = this.sim.core
    if (c.throttle > 0.3 && this.cam.position.distanceTo(c.pos) < 500) {
      const s = c.throttle * 0.12
      this.cam.position.add(new THREE.Vector3((Math.random() - 0.5) * s, (Math.random() - 0.5) * s, (Math.random() - 0.5) * s))
    }
  }

  pipBodyKey(): string | null {
    const mainKey = this.mainBodyKey()
    const s = this.sim
    if (!s.s1) return null
    if (s.s1.phase === 'LANDED' || s.s1.phase === 'FAILED') {
      if (mainKey !== 's1' && s.t - (s.events.find(e => e.text.includes('触地') || e.text.includes('硬着陆'))?.t ?? 0) < 30) return 's1'
      return mainKey === 's1' ? 'core' : null
    }
    return mainKey === 's1' ? 'core' : 's1'
  }

  render() {
    const r = this.renderer
    const size = new THREE.Vector2()
    r.getSize(size)
    const dpr = r.getPixelRatio()
    r.setScissorTest(false)
    r.setViewport(0, 0, size.x, size.y)
    r.render(this.scene, this.cam)

    // 画中画（另一级视角）
    const pk = this.pipBodyKey()
    if (pk && this.camMode !== 'free') {
      const wCss = THREE.MathUtils.clamp(size.x * 0.24, 180, 360)
      const hCss = wCss * 0.5625
      const x = 12, y = 292   // CSS px，自底部
      this.pipCam.aspect = 16 / 9
      this.pipCam.fov = 42
      this.pipCam.updateProjectionMatrix()
      this.trackCam(this.pipCam, pk, this.prevSidePip, this.baseDist(pk) * 1.1, false, 0)
      r.setScissorTest(true)
      r.setScissor(x, y, wCss, hCss)
      r.setViewport(x, y, wCss, hCss)
      r.render(this.scene, this.pipCam)
      r.setScissorTest(false)
      this._pipOn = true
    } else this._pipOn = false
  }
  _pipOn = false

  // ---------- 发布 HUD 快照 ----------
  publishSnap(now: number, warp: number) {
    if (now < this.pubNext) return
    this.pubNext = now + 100
    const s = this.sim
    const c = s.core
    const mass = s.coreMass()
    const el = s.s2Elems
    const snap: Snap = {
      running: s.running,
      t: s.t, warp, warpAuto: this.warpAuto, camMode: this.camMode, muted: audio.muted,
      phaseCore: c.phase, phaseS1: s.s1?.phase ?? '',
      banner: s.banner, events: s.events.slice(),
      telem: {
        alt: c.alt, vel: c.vmag, vv: c.vv, q: c.q, mach: c.mach,
        thrustKN: c.thrustN / 1000, throttle: c.throttle,
        twr: c.thrustN / (mass * G0),
        s1PropPct: s.s1Prop / RK.s1Prop * 100, s2PropPct: s.s2Prop / RK.s2Prop * 100
      },
      s1t: s.s1 ? { alt: s.s1.alt, vel: s.s1.vmag, phase: s.s1.phase } : null,
      orbit: el && el.valid ? { apo: el.apoAlt, peri: el.periAlt, tApo: el.tToApo, vel: c.vmag } : null,
      hist: s.hist, pip: this._pipOn, landedOk: s.landedOk, missionDone: s.missionDone
    }
    publish(snap)
  }
}

export const world = new World()
