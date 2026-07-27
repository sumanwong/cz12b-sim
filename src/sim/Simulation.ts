import * as THREE from 'three'
import { MU, RE, G0, RK, SITE, SHIP, PAD_TABLE_Y } from './constants'
import { atmo, P0, cdOf } from './atmo'
import { orbitElems, Elems } from './orbit'

export interface Ev { t: number; text: string; major?: boolean; good?: boolean }

export class Body {
  pos = new THREE.Vector3()
  vel = new THREE.Vector3()
  quat = new THREE.Quaternion()
  phase = ''
  throttle = 0
  thrustN = 0
  alt = 0; vmag = 0; vv = 0; q = 0; mach = 0; accG = 0
}

const tmpV = new THREE.Vector3()
const tmpQ = new THREE.Quaternion()
const Y_AXIS = new THREE.Vector3(0, 1, 0)

export class Sim {
  t = -8
  running = false
  EC = new THREE.Vector3(0, -(RE + SITE.groundAlt), 0)

  core = new Body()          // 全箭堆叠 → 分离后为二级
  s1: Body | null = null     // 分离后的一级
  sat: Body | null = null    // 分离后的卫星

  s1Prop = RK.s1Prop
  s2Prop = RK.s2Prop
  s1Attached = true
  fairingOn = true
  satAttached = true

  events: Ev[] = []
  banner: Ev | null = null

  // 时序/标志
  sepTimer = -1; s2IgTimer = -1; deployTimer = -1; flipTimer = -1
  maxQPeak = 0; maxQDone = false
  finsOut = false; legsOut = false
  fairingSepped = false
  panelStart = -1          // 太阳能板展开起始时间
  entryDv = 0
  entryDone = false
  singleEng = false
  landedOk: boolean | null = null
  landRel = new THREE.Vector3()
  s2Elems: Elems | null = null
  orbitFinal: Elems | null = null
  boostbackDir = new THREE.Vector3(-1, 0.12, 0).normalize()
  predCache = { x: 0, z: 0, t: -99 }
  missionDone = false

  ship = { x: SHIP.x0, z: 0 }
  hist = { t: [] as number[], alt: [] as number[], vel: [] as number[] }
  private histNext = 0

  constructor() {
    this.core.pos.set(0, PAD_TABLE_Y, 0)
    this.core.phase = 'PAD'
    this.updateDerived(this.core, 21.2)
  }

  // ---------- 工具 ----------
  upAt(p: THREE.Vector3) { return p.clone().sub(this.EC).normalize() }
  altAt(p: THREE.Vector3) { return p.distanceTo(this.EC) - RE }
  eastAt(p: THREE.Vector3) {
    const up = this.upAt(p)
    return new THREE.Vector3(1, 0, 0).addScaledVector(up, -up.x).normalize()
  }
  coreMass() {
    let m = RK.s2Dry + this.s2Prop
    if (this.s1Attached) m += RK.s1Dry + this.s1Prop
    if (this.fairingOn) m += RK.fairingMass
    if (this.satAttached) m += RK.satMass
    return m
  }
  s1Mass() { return RK.s1Dry + this.s1Prop }

  ev(text: string, major = false, good = true) {
    const e = { t: this.t, text, major, good }
    this.events.push(e)
    if (major) this.banner = e
  }

  eng1(p: number) { return RK.eng1Vac - (RK.eng1Vac - RK.eng1SL) * p / P0 }
  isp1(p: number) { return RK.isp1Vac - (RK.isp1Vac - RK.isp1SL) * p / P0 }

  // 指向控制：限速转动到目标方向
  steer(b: Body, dir: THREE.Vector3, rateDeg: number, dt: number) {
    tmpQ.setFromUnitVectors(Y_AXIS, dir.clone().normalize())
    b.quat.rotateTowards(tmpQ, THREE.MathUtils.degToRad(rateDeg) * dt)
  }
  axisOf(b: Body) { return tmpV.copy(Y_AXIS).applyQuaternion(b.quat).clone() }

  updateDerived(b: Body, _area: number) {
    b.alt = this.altAt(b.pos)
    b.vmag = b.vel.length()
    const up = this.upAt(b.pos)
    b.vv = b.vel.dot(up)
    const { rho, a } = atmo(b.alt)
    b.q = 0.5 * rho * b.vmag * b.vmag
    b.mach = b.vmag / a
  }

  // 半积分（半隐式欧拉）
  integrate(b: Body, dt: number, mass: number, thrustVec: THREE.Vector3, cd: number, area: number, extra?: THREE.Vector3) {
    const r = b.pos.clone().sub(this.EC)
    const rm = r.length()
    const acc = r.multiplyScalar(-MU / (rm * rm * rm))     // 球形引力
    acc.addScaledVector(thrustVec, 1 / mass)
    const { rho } = atmo(b.alt)
    if (rho > 1e-10 && b.vmag > 0.1) {
      const fd = 0.5 * rho * b.vmag * cd * area / mass
      acc.addScaledVector(b.vel, -fd)
    }
    if (extra) acc.add(extra)
    b.accG = acc.clone().add(b.pos.clone().sub(this.EC).normalize().multiplyScalar(MU / (rm * rm))).length() / G0
    b.vel.addScaledVector(acc, dt)
    b.pos.addScaledVector(b.vel, dt)
  }

  // 弹道落点预测（含气动阻力）
  predictImpact(b: Body, mass: number) {
    if (this.t - this.predCache.t < 0.4) return this.predCache
    const p = b.pos.clone(), v = b.vel.clone()
    for (let i = 0; i < 900; i++) {
      const r = p.clone().sub(this.EC); const rm = r.length(); const alt = rm - RE
      if (alt <= SHIP.deckAlt) break
      const dt = alt > 25000 ? 4 : (alt > 5000 ? 2 : 1)
      const acc = r.multiplyScalar(-MU / (rm * rm * rm))
      const { rho } = atmo(alt)
      const vm = v.length()
      if (rho > 1e-10 && vm > 1) acc.addScaledVector(v, -0.5 * rho * vm * 1.15 * 15 / mass)
      v.addScaledVector(acc, dt); p.addScaledVector(v, dt)
    }
    this.predCache = { x: p.x, z: p.z, t: this.t }
    return this.predCache
  }

  // ---------- 主步进 ----------
  step(dt: number) {
    if (!this.running) return
    this.t += dt
    this.stepCore(dt)
    if (this.s1) this.stepS1(dt)
    if (this.sat) this.stepSat(dt)
    this.stepShip(dt)
    // 遥测历史
    if (this.t >= this.histNext && this.t >= 0) {
      this.histNext = this.t + 1
      this.hist.t.push(this.t); this.hist.alt.push(this.core.alt); this.hist.vel.push(this.core.vmag)
      if (this.hist.t.length > 4000) { this.hist.t.shift(); this.hist.alt.shift(); this.hist.vel.shift() }
    }
    if (this.panelStart < 0 && this.sat && this.t > this.deployTimer + 3) this.panelStart = this.t
    if (!this.missionDone && this.sat && this.s1 && (this.s1.phase === 'LANDED' || this.s1.phase === 'FAILED')) {
      this.missionDone = true
      if (this.landedOk) this.ev('任务圆满成功：卫星入轨 + 一级海上回收成功', true)
    }
  }

  private stepCore(dt: number) {
    const c = this.core
    const up = this.upAt(c.pos)
    const mass = this.coreMass()
    const area = this.fairingOn ? Math.PI * (RK.fairingDia / 2) ** 2 : Math.PI * (RK.dia / 2) ** 2
    const { p } = atmo(c.alt)

    let dir = up.clone(), thr = 0, rate = 5
    let stage: 1 | 2 = this.s1Attached ? 1 : 2

    switch (c.phase) {
      case 'PAD': {
        // T-3 点火 → 推力爬升；T0 释放
        if (this.t >= -3) thr = Math.min(1, (this.t + 3) / 2.6)
        if (this.t >= -3 && this.t < -2.9 && !this.events.some(e => e.text.includes('点火'))) this.ev('一级 9 机点火', true)
        if (this.t >= 0) { c.phase = 'ASCENT'; this.ev('起飞！CZ-12B 离架', true) }
        // 锁定在台上
        c.vel.set(0, 0, 0)
        c.throttle = thr
        c.thrustN = thr * RK.n1 * this.eng1(p)
        this.updateDerived(c, area)
        return
      }
      case 'ASCENT': {
        thr = 1
        // 动压 / 过载闭环节流
        if (c.q > RK.qLimit) thr = Math.min(thr, Math.max(0.55, 1 - (c.q - RK.qLimit) / 18000))
        const thrustFull = RK.n1 * this.eng1(p)
        if (thrustFull / (mass * G0) * 1 > RK.gLimit) thr = Math.min(thr, RK.gLimit * mass * G0 / thrustFull)

        // 制导：垂直 → 俯仰 kick 向东 → 重力转弯
        const east = this.eastAt(c.pos)
        if (c.alt < 250 || c.vmag < 45) {
          dir = up.clone()
        } else {
          const fpaTilt = Math.acos(Math.min(1, Math.max(-1, c.vel.clone().normalize().dot(up))))
          if (fpaTilt < THREE.MathUtils.degToRad(20)) {
            // kick：逐步压低 20° 向东
            const k = THREE.MathUtils.degToRad(Math.min(20, (c.vmag - 45) / 12))
            dir = up.clone().multiplyScalar(Math.cos(k)).addScaledVector(east, Math.sin(k))
            rate = 4
          } else {
            dir = c.vel.clone().normalize()   // 重力转弯跟随速度
            rate = 5
          }
        }
        // Max-Q 检测
        if (c.q > this.maxQPeak) this.maxQPeak = c.q
        if (!this.maxQDone && this.maxQPeak > 15000 && c.q < this.maxQPeak - 800) {
          this.maxQDone = true; this.ev(`Max-Q 最大动压 ${(this.maxQPeak / 1000).toFixed(1)} kPa`, true)
        }
        // MECO：达速或回收燃料预算触底
        if (c.vmag >= RK.stagingV || this.s1Prop <= RK.s1Reserve) {
          c.phase = 'MECO'; this.sepTimer = this.t + 3
          this.ev(`MECO 一级主发动机关机（v=${c.vmag.toFixed(0)} m/s, h=${(c.alt / 1000).toFixed(1)} km）`, true)
          thr = 0
        }
        break
      }
      case 'MECO': {
        dir = c.vel.clone().normalize(); thr = 0
        if (this.t >= this.sepTimer) this.separate()
        break
      }
      case 'S2_WAIT': {
        dir = c.vel.clone().normalize(); thr = 0; stage = 2
        if (this.t >= this.s2IgTimer) { c.phase = 'S2_BURN1'; this.ev('二级 4 机点火（一段）', true) }
        break
      }
      case 'S2_BURN1': {
        stage = 2; thr = 1; rate = 8
        const el = orbitElems(c.pos, c.vel, this.EC); this.s2Elems = el
        const east2 = this.eastAt(c.pos)
        const hor = c.vel.clone().addScaledVector(up, -c.vv)
        const horDir = hor.lengthSq() > 1 ? hor.normalize() : east2
        // 时间-远地点闭环俯仰
        const tApo = el.valid ? el.tToApo : 0
        let thDeg = THREE.MathUtils.clamp((70 - tApo) * 0.5, -2, 32)
        if (c.vv < 60) thDeg = Math.max(thDeg, THREE.MathUtils.clamp((60 - c.vv) * 0.3, 0, 42))
        const th = THREE.MathUtils.degToRad(thDeg)
        dir = horDir.multiplyScalar(Math.cos(th)).addScaledVector(up, Math.sin(th)).normalize()
        if (this.fairingOn && c.alt > 110000) {
          this.fairingOn = false; this.fairingSepped = true
          this.ev('整流罩分离', true)
        }
        if (el.valid && el.apoAlt >= RK.targetApo) {
          c.phase = 'COAST1'; thr = 0
          this.ev(`SECO-1 二级一次关机（远地点 ${(el.apoAlt / 1000).toFixed(0)} km）`, true)
        }
        if (this.s2Prop <= 300) { c.phase = 'COAST1'; thr = 0; this.ev('SECO-1（推进剂耗尽保护）', true, false) }
        break
      }
      case 'COAST1': {
        stage = 2; thr = 0; rate = 6
        dir = c.vel.clone().normalize()
        const el = orbitElems(c.pos, c.vel, this.EC); this.s2Elems = el
        // 近地点 < 0，在远地点附近立即二次点火圆轨
        if (el.valid && el.apoAlt > 150000 && el.tToApo < 26) { c.phase = 'S2_BURN2'; this.ev('二级二次点火（圆化）', true) }
        break
      }
      case 'S2_BURN2': {
        stage = 2; thr = 1; rate = 8
        dir = c.vel.clone().normalize()
        const el = orbitElems(c.pos, c.vel, this.EC); this.s2Elems = el
        if ((el.valid && el.periAlt >= RK.targetPeri) || this.s2Prop <= 120) {
          c.phase = 'ORBIT'; thr = 0
          this.orbitFinal = el
          this.deployTimer = this.t + 12
          this.ev(`SECO-2 入轨成功：${(el.periAlt / 1000).toFixed(0)} × ${(el.apoAlt / 1000).toFixed(0)} km`, true)
        }
        break
      }
      case 'ORBIT': {
        stage = 2; thr = 0
        dir = c.vel.clone().normalize()
        this.s2Elems = orbitElems(c.pos, c.vel, this.EC)
        if (this.satAttached && this.t >= this.deployTimer) {
          this.satAttached = false
          this.sat = new Body()
          this.sat.pos.copy(c.pos).addScaledVector(this.axisOf(c), RK.s2Len + 2)
          this.sat.vel.copy(c.vel).addScaledVector(this.axisOf(c), 0.6)
          this.sat.quat.copy(c.quat)
          this.sat.phase = 'ORBIT'
          c.vel.addScaledVector(this.axisOf(c), -0.25)
          this.ev('星箭分离：卫星入轨', true)
        }
        break
      }
    }

    // 推力/质量流
    this.steer(c, dir, rate, dt)
    const axis = this.axisOf(c)
    let thrustN = 0
    if (thr > 0.01) {
      if (stage === 1 && this.s1Prop > 0) {
        thr = Math.max(thr, RK.minThr)
        thrustN = thr * RK.n1 * this.eng1(p)
        const mdot = thrustN / (this.isp1(p) * G0)
        this.s1Prop = Math.max(0, this.s1Prop - mdot * dt)
      } else if (stage === 2 && this.s2Prop > 0) {
        thrustN = thr * RK.n2 * RK.eng2Vac
        const mdot = thrustN / (RK.isp2Vac * G0)
        this.s2Prop = Math.max(0, this.s2Prop - mdot * dt)
      } else { thr = 0 }
    }
    c.throttle = thr; c.thrustN = thrustN

    const cd = cdOf(c.mach)
    this.integrate(c, dt, this.coreMass(), axis.multiplyScalar(thrustN), cd, area)
    this.updateDerived(c, area)
  }

  private separate() {
    const c = this.core
    const axis = this.axisOf(c)
    // 生成一级刚体
    const s1 = new Body()
    s1.pos.copy(c.pos)
    s1.vel.copy(c.vel).addScaledVector(axis, -1.2)
    s1.quat.copy(c.quat)
    s1.phase = 'FLIP'
    this.s1 = s1
    this.flipTimer = this.t + 1.5
    // core 重定基准到二级底部
    this.s1Attached = false
    c.pos.addScaledVector(axis, RK.s1Len + RK.interLen)
    c.vel.addScaledVector(axis, 0.8)
    c.phase = 'S2_WAIT'
    this.s2IgTimer = this.t + 2.5
    this.ev('一二级分离', true)
    this.updateDerived(s1, 15)
  }

  private stepS1(dt: number) {
    const b = this.s1!
    const up = this.upAt(b.pos)
    const mass = this.s1Mass()
    const { p } = atmo(b.alt)
    const area = Math.PI * (RK.dia / 2) ** 2
    let dir = b.vel.lengthSq() > 1 ? b.vel.clone().normalize() : up.clone()
    let thr = 0, nEng = 3, rate = 18
    const extra = new THREE.Vector3()

    switch (b.phase) {
      case 'FLIP': {
        if (this.t < this.flipTimer) { dir = this.axisOf(b) }
        else {
          const pred = this.predictImpact(b, mass)
          const err = new THREE.Vector3(this.ship.x - pred.x, 0, this.ship.z - pred.z)
          const hor = err.clone().addScaledVector(up, -err.dot(up))
          this.boostbackDir = hor.normalize().addScaledVector(up, 0.1).normalize()
          dir = this.boostbackDir
          const ang = this.axisOf(b).angleTo(dir)
          if (ang < THREE.MathUtils.degToRad(18)) { b.phase = 'BOOSTBACK'; this.ev('一级返场点火 Boostback（3 机）', true) }
        }
        break
      }
      case 'BOOSTBACK': {
        const pred = this.predictImpact(b, mass)
        const err = new THREE.Vector3(this.ship.x - pred.x, 0, this.ship.z - pred.z)
        const hor = err.clone().addScaledVector(up, -err.dot(up))
        const errLen = hor.length()
        dir = errLen > 1 ? hor.clone().normalize().addScaledVector(up, 0.1).normalize() : this.boostbackDir
        thr = 1; nEng = 3; rate = 14
        // 落点闭环切断：预测落点从超越船 → 收敛到船附近
        if ((pred.x <= this.ship.x + 900 && Math.abs(pred.z) < 4000) || this.s1Prop <= 21000) {
          b.phase = 'COAST'
          if (!this.finsOut) { this.finsOut = true; this.ev('栅格舵展开') }
          this.ev(`Boostback 关机（预测落点偏差 ${(errLen / 1000).toFixed(1)} km）`, true)
        }
        break
      }
      case 'COAST': {
        dir = b.vel.clone().normalize().negate()   // 尾部朝前（发动机朝速度方向）
        rate = 10
        if (b.alt < 50000 && b.vv < 0) { b.phase = 'DESCENT'; this.ev('再入大气，栅格舵气动控制', true) }
        break
      }
      case 'ENTRY': {
        dir = b.vel.clone().normalize().negate()
        thr = 0.62; nEng = 3; rate = 12
        const F = thr * 3 * this.eng1(p)
        this.entryDv += F / mass * dt
        if (this.entryDv >= 520 || b.vmag < 480 || this.s1Prop <= 12000) {
          this.entryDone = true
          b.phase = 'DESCENT'; this.ev('再入点火结束，气动减速段', true)
        }
        break
      }
      case 'DESCENT': {
        dir = b.vel.clone().normalize().negate()
        rate = 10
        // 再入减速点火（进入稠密大气且速度高）
        if (!this.entryDone && b.alt < 30000 && b.vmag > 600 && b.vv < 0) {
          b.phase = 'ENTRY'; this.entryDv = 0
          this.ev('再入减速点火 Entry Burn（3 机低节流）', true)
          break
        }
        // 栅格舵升力落点修正
        const pred = this.predictImpact(b, mass)
        const err = new THREE.Vector3(this.ship.x - pred.x, 0, this.ship.z - pred.z)
        const hor = err.clone().addScaledVector(up, -err.dot(up))
        const gain = Math.min(1, b.q / 6000)
        if (hor.length() > 5) extra.copy(hor.normalize()).multiplyScalar(Math.min(3, hor.length() * 0.004) * gain)
        // 着陆点火触发（hoverslam）：目标为 300m 高度减速至 -40 m/s
        const h = b.alt - SHIP.deckAlt
        const aAvail = 3 * this.eng1(p) / mass - G0
        const need = (b.vv * b.vv - 1600) / (2 * Math.max(h - 300, 1))
        if (h < 8000 && b.vv < -60 && need > 0.8 * aAvail) {
          b.phase = 'LANDING'; this.ev('着陆点火 Landing Burn（3 机 hoverslam）', true)
        }
        break
      }
      case 'LANDING': {
        const h = Math.max(b.alt - SHIP.deckAlt, 0)
        const shipPos = this.shipWorldPos()
        // 两段式：3 机 hoverslam 减速至 ~300m/-40m/s，再切单台中心机精确着陆
        // 单机最小节流对末期箭体 T/W < 1，可平稳下降，避免悬停振荡耗尽燃料
        if (!this.singleEng && (b.vv > -45 || h < 260)) {
          this.singleEng = true; this.ev('切换单台中心发动机精确着陆')
        }
        nEng = this.singleEng ? 1 : 3
        rate = 15
        const eng = this.eng1(p)
        const aMax = Math.max(2, nEng * eng / mass - G0)
        // 期望垂速剖面 + 前馈减速度（纯反馈会产生稳态滞后导致触地超速）
        let vDes: number, aFF: number
        if (this.singleEng) {
          const aT = Math.max(2.2, Math.min(0.72 * aMax, 5.5))
          vDes = h > 22 ? -Math.sqrt(2 * aT * Math.max(h - 16, 0)) - 2.0 : -2.0
          aFF = h > 22 ? aT : 0
        } else {
          const aT = 0.85 * aMax
          vDes = -Math.sqrt(1600 + 2 * aT * Math.max(h - 300, 0)) // 目标 -40m/s @300m
          aFF = aT
        }
        const gain = h < 60 ? 2.5 : 1.4
        const aCmd = THREE.MathUtils.clamp(G0 + aFF + (vDes - b.vv) * gain, -2, G0 + aMax)
        thr = THREE.MathUtils.clamp(aCmd * mass / (nEng * eng), RK.minThr, 1)
        // 姿态：垂直 + 水平位置/速度修正
        const errH = shipPos.clone().sub(b.pos); errH.addScaledVector(up, -errH.dot(up))
        const vH = b.vel.clone().addScaledVector(up, -b.vv)
        const lat = errH.multiplyScalar(0.004).addScaledVector(vH, -0.05)
        if (lat.length() > 0.28) lat.setLength(0.28)
        dir = up.clone().add(lat).normalize()
        if (!this.legsOut && h < 280) { this.legsOut = true; this.ev('着陆腿展开') }
        if (h <= 0.8) {
          const okV = Math.abs(b.vv) < 10
          const okH = vH.length() < 8
          this.landedOk = okV && okH
          b.phase = this.landedOk ? 'LANDED' : 'FAILED'
          b.vel.set(0, 0, 0); b.throttle = 0; b.thrustN = 0
          // 记录相对船位
          this.landRel.copy(b.pos).sub(shipPos)
          this.ev(this.landedOk
            ? `一级触地成功！垂速 ${Math.abs(b.vv).toFixed(1)} m/s（<10 m/s）`
            : `一级硬着陆（垂速 ${Math.abs(b.vv).toFixed(1)} m/s）`, true, this.landedOk)
          return
        }
        break
      }
      case 'LANDED': case 'FAILED': {
        // 固定在甲板上（跟随船）
        const sp = this.shipWorldPos()
        b.pos.copy(sp).add(this.landRel)
        this.steer(b, this.upAt(b.pos), 5, dt)
        this.updateDerived(b, area)
        return
      }
    }

    this.steer(b, dir, rate, dt)
    const axis = this.axisOf(b)
    let thrustN = 0
    if (thr > 0.01 && this.s1Prop > 0) {
      thrustN = thr * nEng * this.eng1(p)
      const mdot = thrustN / (this.isp1(p) * G0)
      this.s1Prop = Math.max(0, this.s1Prop - mdot * dt)
    } else thr = 0
    b.throttle = thr; b.thrustN = thrustN

    let cd = 1.05 + (this.finsOut ? 0.25 : 0)
    if (b.phase === 'FLIP' || b.phase === 'BOOSTBACK') cd = 0.6
    this.integrate(b, dt, this.s1Mass(), axis.multiplyScalar(thrustN), cd, area, extra)
    this.updateDerived(b, area)
  }

  private stepSat(dt: number) {
    const s = this.sat!
    this.integrate(s, dt, RK.satMass, new THREE.Vector3(), 0.5, 8)
    this.steer(s, s.vel.clone().normalize(), 2, dt)
    this.updateDerived(s, 8)
  }

  shipWorldPos() {
    // 球面上按局地水平偏移放置
    const v = new THREE.Vector3(this.ship.x, RE + SHIP.deckAlt - SITE.groundAlt, this.ship.z)
    // 以 EC 为球心投影
    const dirv = new THREE.Vector3(this.ship.x, RE, this.ship.z).normalize()
    return this.EC.clone().addScaledVector(dirv, RE + SHIP.deckAlt) 
  }

  private stepShip(dt: number) {
    const b = this.s1
    if (!b) return
    // 回收船跟随火箭实时水平位置（限速机动）
    if ((b.phase === 'DESCENT' || b.phase === 'LANDING') && b.alt < 22000) {
      const vmax = 32
      const dx = b.pos.x - this.ship.x, dz = b.pos.z - this.ship.z
      const d = Math.hypot(dx, dz)
      if (d > 1) {
        const mv = Math.min(vmax * dt, d)
        this.ship.x += dx / d * mv; this.ship.z += dz / d * mv
      }
    }
  }

  // 自动倍率
  autoWarp(): number {
    const c = this.core
    let cw = 1
    if (c.phase === 'COAST1') {
      const ta = this.s2Elems?.tToApo ?? 0
      cw = ta > 260 ? 16 : ta > 70 ? 4 : 1
    } else if (c.phase === 'ORBIT') cw = this.satAttached ? 1 : (this.panelStart > 0 && this.t > this.panelStart + 14 ? 16 : 1)
    else cw = 1
    let sw = 99
    if (this.s1) {
      const ph = this.s1.phase
      if (ph === 'COAST') sw = this.s1.alt > 62000 && this.s1.vv > -200 ? 4 : (this.s1.alt > 60000 ? 2 : 1)
      else if (ph === 'DESCENT') sw = this.s1.alt > 35000 ? 2 : 1
      else if (ph === 'LANDED' || ph === 'FAILED') sw = 99
      else sw = 1
    } else if (c.phase !== 'PAD' && c.phase !== 'ASCENT') sw = 99
    return Math.min(cw, sw === 99 && cw === 1 ? 1 : sw, 16) || 1
  }

  needFineDt(): boolean {
    return !!(this.s1 && this.s1.phase === 'LANDING')
  }

  start() { this.running = true }
}
