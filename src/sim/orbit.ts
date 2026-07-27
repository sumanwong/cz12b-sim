import * as THREE from 'three'
import { MU, RE } from './constants'

export interface Elems {
  a: number; e: number; rApo: number; rPeri: number
  apoAlt: number; periAlt: number; tToApo: number; period: number
  hVec: THREE.Vector3; eVec: THREE.Vector3; valid: boolean
}

export function orbitElems(pos: THREE.Vector3, vel: THREE.Vector3, EC: THREE.Vector3): Elems {
  const r = pos.clone().sub(EC)
  const rm = r.length()
  const v2 = vel.lengthSq()
  const energy = v2 / 2 - MU / rm
  const h = r.clone().cross(vel)
  const eVec = vel.clone().cross(h).divideScalar(MU).sub(r.clone().divideScalar(rm))
  const e = eVec.length()
  const bad = { a: 0, e: 0, rApo: rm, rPeri: rm, apoAlt: rm - RE, periAlt: rm - RE, tToApo: 0, period: 0, hVec: h, eVec, valid: false }
  if (energy >= -1e-8) return { ...bad, rApo: Infinity, apoAlt: Infinity }
  const a = -MU / (2 * energy)
  const rApo = a * (1 + e), rPeri = a * (1 - e)
  const n = Math.sqrt(MU / (a * a * a))
  const period = 2 * Math.PI / n
  // 真近点角 → 偏近点角 → 平近点角 → 到远地点时间
  let nu = Math.acos(Math.min(1, Math.max(-1, eVec.dot(r) / (e * rm + 1e-12))))
  if (r.dot(vel) < 0) nu = 2 * Math.PI - nu
  const E = Math.atan2(Math.sqrt(Math.max(0, 1 - e * e)) * Math.sin(nu), e + Math.cos(nu))
  let M = E - e * Math.sin(E)
  if (M < 0) M += 2 * Math.PI
  let tToApo = (Math.PI - M) / n
  if (tToApo < 0) tToApo += period
  return { a, e, rApo, rPeri, apoAlt: rApo - RE, periAlt: rPeri - RE, tToApo, period, hVec: h, eVec, valid: true }
}
