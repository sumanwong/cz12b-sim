import { useSyncExternalStore } from 'react'
import type { Ev } from './sim/Simulation'

export interface Snap {
  running: boolean
  t: number
  warp: number
  warpAuto: boolean
  camMode: string
  muted: boolean
  phaseCore: string
  phaseS1: string
  banner: Ev | null
  events: Ev[]
  telem: {
    alt: number; vel: number; vv: number; q: number; mach: number
    thrustKN: number; throttle: number; twr: number
    s1PropPct: number; s2PropPct: number
  }
  s1t: { alt: number; vel: number; phase: string } | null
  orbit: { apo: number; peri: number; tApo: number; vel: number } | null
  hist: { t: number[]; alt: number[]; vel: number[] }
  pip: boolean
  landedOk: boolean | null
  missionDone: boolean
}

const empty: Snap = {
  running: false, t: -8, warp: 1, warpAuto: true, camMode: 'auto', muted: false,
  phaseCore: 'PAD', phaseS1: '', banner: null, events: [],
  telem: { alt: 0, vel: 0, vv: 0, q: 0, mach: 0, thrustKN: 0, throttle: 0, twr: 0, s1PropPct: 100, s2PropPct: 100 },
  s1t: null, orbit: null, hist: { t: [], alt: [], vel: [] }, pip: false, landedOk: null, missionDone: false
}

let snap: Snap = empty
const subs = new Set<() => void>()

export function publish(s: Snap) { snap = s; subs.forEach(f => f()) }
export function useSim(): Snap {
  return useSyncExternalStore(
    (cb) => { subs.add(cb); return () => subs.delete(cb) },
    () => snap
  )
}
