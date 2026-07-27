// —— 分段指数大气模型（近似 US76）——
// 每段: [h0, p0(Pa), T(K), H(标高 m)]
const SEG: [number, number, number, number][] = [
  [0,      101325, 288, 8440],
  [11000,  22632,  217, 6360],
  [25000,  2549,   222, 6510],
  [47000,  120.4,  271, 7920],
  [71000,  3.96,   217, 6350],
  [100000, 0.032,  200, 5900],
  [150000, 4.5e-6, 634, 25000]
]

export function atmo(h: number): { rho: number; p: number; T: number; a: number } {
  if (h < 0) h = 0
  if (h > 400000) return { rho: 0, p: 0, T: 800, a: 700 }
  let s = SEG[0]
  for (let i = SEG.length - 1; i >= 0; i--) if (h >= SEG[i][0]) { s = SEG[i]; break }
  const p = s[1] * Math.exp(-(h - s[0]) / s[3])
  const T = s[2]
  const rho = p / (287.05 * T)
  const a = Math.sqrt(1.4 * 287.05 * T)
  return { rho, p, T, a }
}

export const P0 = 101325

// 阻力系数随马赫数
export function cdOf(m: number, base = 0.32): number {
  if (m < 0.8) return base
  if (m < 1.25) return base + (0.78 - base) * (m - 0.8) / 0.45
  if (m < 5) return 0.78 - (0.78 - base * 0.85) * (m - 1.25) / 3.75
  return base * 0.85
}
