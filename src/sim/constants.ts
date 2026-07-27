// —— 全局物理与火箭常量（参考 CZ-12B 公开参数演绎）——
export const MU = 3.986e14           // 地球引力常数 m^3/s^2
export const RE = 6371000            // 地球半径 m
export const G0 = 9.80665

export const SITE = {
  name: '文昌航天发射场',
  lat: 19.6, lon: 110.9,
  groundAlt: 4,     // 场坪海拔 m
  padTopAlt: 9.5    // 发射台台面海拔 m
}
export const PAD_TABLE_Y = SITE.padTopAlt - SITE.groundAlt   // 台面相对场坪高度 = 5.5m

export const RK = {
  dia: 4.37, fairingDia: 5.2, fairingLen: 16,
  s1Len: 41, interLen: 3, s2Len: 12, totalLen: 72,

  // 质量 kg
  s1Dry: 28000, s1Prop: 245000, s1Reserve: 40000,   // 一级保留回收燃料
  s2Dry: 6500, s2Prop: 118000,
  fairingMass: 2500, satMass: 5000,

  // 一级 9 台液氧煤油（1 中心 + 8 环形）
  n1: 9, eng1SL: 600000, eng1Vac: 665000, isp1SL: 300, isp1Vac: 335,
  // 二级 4 台
  n2: 4, eng2Vac: 320000, isp2Vac: 348,
  minThr: 0.4,

  targetApo: 200000, targetPeri: 192000,
  stagingV: 1600,          // MECO 目标速度 m/s
  qLimit: 30000,           // 动压闭环上限 Pa
  gLimit: 4.3              // 过载上限 g
}

export const SHIP = { x0: 50000, deckAlt: 9.5, len: 92, wid: 52 }

export function glow() {
  return RK.s1Dry + RK.s1Prop + RK.s2Dry + RK.s2Prop + RK.fairingMass + RK.satMass
}
