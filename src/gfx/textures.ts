import * as THREE from 'three'

function cv(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  return { c, g: c.getContext('2d')! }
}
function tex(c: HTMLCanvasElement, repX = 1, repY = 1) {
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(repX, repY)
  t.anisotropy = 4
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// —— 国旗 —— 
function drawFlag(g: CanvasRenderingContext2D, x: number, y: number, w: number) {
  const h = w * 2 / 3
  g.fillStyle = '#de2910'; g.fillRect(x, y, w, h)
  const star = (cx: number, cy: number, r: number, rot = 0) => {
    g.fillStyle = '#ffde00'; g.beginPath()
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + rot + i * 2 * Math.PI / 5
      const a2 = a + Math.PI / 5
      g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a))
      g.lineTo(cx + r * 0.42 * Math.cos(a2), cy + r * 0.42 * Math.sin(a2))
    }
    g.closePath(); g.fill()
  }
  const u = w / 30
  star(x + 5 * u, y + 5 * u, 3 * u)
  star(x + 10 * u, y + 2 * u, u, 0.5); star(x + 12 * u, y + 4 * u, u, 0.9)
  star(x + 12 * u, y + 7 * u, u, 0.3); star(x + 10 * u, y + 9 * u, u, 0.6)
}

// —— 一级箭体涂装：白底蓝带 + 横排「中国航天 CZ-12B」+ 国旗 ——
export function hullS1Texture(): THREE.Texture {
  const { c, g } = cv(2048, 2048)
  g.fillStyle = '#f4f6f8'; g.fillRect(0, 0, 2048, 2048)
  // 底部深色发动机段
  g.fillStyle = '#3a3f46'; g.fillRect(0, 1900, 2048, 148)
  g.fillStyle = '#22262b'; g.fillRect(0, 2020, 2048, 28)
  // 蓝带
  g.fillStyle = '#1d4ba0'; g.fillRect(0, 120, 2048, 60)
  g.fillStyle = '#1d4ba0'; g.fillRect(0, 1830, 2048, 46)
  // 竖纹细节
  g.strokeStyle = 'rgba(0,0,0,0.05)'; g.lineWidth = 3
  for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 256, 0); g.lineTo(i * 256, 2048); g.stroke() }
  // 横排大字（画两遍，绕筒两侧可见）
  g.fillStyle = '#c8102e'
  g.font = 'bold 150px "Microsoft YaHei", sans-serif'
  g.textAlign = 'center'
  for (const cx of [512, 1536]) {
    g.fillText('中国航天', cx, 760)
    g.fillStyle = '#12295e'
    g.font = 'bold 130px Arial'
    g.fillText('CZ-12B', cx, 950)
    drawFlag(g, cx - 110, 1080, 220)
    g.fillStyle = '#c8102e'; g.font = 'bold 150px "Microsoft YaHei", sans-serif'
  }
  return tex(c)
}

// —— 二级 / 级间段 ——
export function hullS2Texture(): THREE.Texture {
  const { c, g } = cv(1024, 1024)
  g.fillStyle = '#f4f6f8'; g.fillRect(0, 0, 1024, 1024)
  g.fillStyle = '#1d4ba0'; g.fillRect(0, 60, 1024, 42)
  g.fillStyle = '#c8102e'; g.font = 'bold 120px "Microsoft YaHei", sans-serif'; g.textAlign = 'center'
  for (const cx of [256, 768]) {
    g.fillText('中国航天', cx, 480)
    drawFlag(g, cx - 80, 560, 160)
  }
  g.fillStyle = '#3a3f46'; g.fillRect(0, 940, 1024, 84)
  return tex(c)
}

export function interstageTexture(): THREE.Texture {
  const { c, g } = cv(512, 256)
  g.fillStyle = '#2f3338'; g.fillRect(0, 0, 512, 256)
  g.fillStyle = '#22262b'
  for (let i = 0; i < 16; i++) g.fillRect(i * 32, 0, 4, 256)
  return tex(c)
}

// —— 整流罩 ——
export function fairingTexture(): THREE.Texture {
  const { c, g } = cv(1024, 1024)
  g.fillStyle = '#f7f9fb'; g.fillRect(0, 0, 1024, 1024)
  g.fillStyle = '#1d4ba0'; g.fillRect(0, 880, 1024, 40)
  g.font = 'bold 92px Arial'; g.fillStyle = '#12295e'; g.textAlign = 'center'
  g.fillText('CZ-12B', 512, 560)
  drawFlag(g, 512 - 70, 610, 140)
  return tex(c)
}

// —— 栅格舵 ——
export function gridFinTexture(): THREE.Texture {
  const { c, g } = cv(256, 256)
  g.fillStyle = '#6a6f75'; g.fillRect(0, 0, 256, 256)
  g.strokeStyle = '#3b3f44'; g.lineWidth = 8
  for (let i = 0; i <= 8; i++) {
    g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, 256); g.stroke()
    g.beginPath(); g.moveTo(0, i * 32); g.lineTo(256, i * 32); g.stroke()
  }
  return tex(c)
}

// —— 程序化地球（等距投影蓝色大理石）——
function noiseGrid(n: number, seed: number) {
  const a = new Float32Array(n * n)
  let s = seed
  const rnd = () => { s = (s * 16807) % 2147483647; return (s & 0xffff) / 0xffff }
  for (let i = 0; i < n * n; i++) a[i] = rnd()
  return (x: number, y: number) => {
    x = ((x % 1) + 1) % 1 * n; y = Math.min(Math.max(y * n, 0), n - 1.001)
    const xi = Math.floor(x), yi = Math.floor(y)
    const xf = x - xi, yf = y - yi
    const sm = (t: number) => t * t * (3 - 2 * t)
    const g4 = (X: number, Y: number) => a[(Y % n) * n + (X % n)]
    return g4(xi, yi) * (1 - sm(xf)) * (1 - sm(yf)) + g4(xi + 1, yi) * sm(xf) * (1 - sm(yf)) +
      g4(xi, yi + 1) * (1 - sm(xf)) * sm(yf) + g4(xi + 1, yi + 1) * sm(xf) * sm(yf)
  }
}
function fbm(fns: ((x: number, y: number) => number)[], x: number, y: number) {
  let v = 0, amp = 0.5
  for (const f of fns) { v += f(x, y) * amp; amp *= 0.55 }
  return v
}

export function earthTexture(): THREE.Texture {
  const W = 1024, H = 512
  const { c, g } = cv(W, H)
  const img = g.createImageData(W, H)
  const oct = [noiseGrid(8, 12345), noiseGrid(16, 54321), noiseGrid(32, 77777), noiseGrid(64, 24680), noiseGrid(128, 13579)]
  const cl = [noiseGrid(12, 999), noiseGrid(24, 888), noiseGrid(48, 777)]
  for (let y = 0; y < H; y++) {
    const lat = (0.5 - y / H) * Math.PI
    for (let x = 0; x < W; x++) {
      const u = x / W, v = y / H
      const n = fbm(oct, u * 2, v * 2)
      const ice = Math.abs(lat) > 1.15
      let r: number, gg: number, b: number
      if (n > 0.52) { // 陆地
        const t = (n - 0.52) / 0.2
        r = 60 + t * 90; gg = 92 + t * 70; b = 42 + t * 30
        if (Math.abs(lat) > 0.85) { r = r * 0.7 + 60; gg = gg * 0.7 + 60; b = b * 0.7 + 60 }
      } else { // 海洋
        const d = (0.52 - n) / 0.52
        r = 12 + 18 * (1 - d); gg = 48 + 45 * (1 - d); b = 105 + 65 * (1 - d)
      }
      if (ice) { r = 225; gg = 235; b = 245 }
      // 云
      const cn = fbm(cl, u * 3 + 7, v * 3)
      if (cn > 0.56) {
        const ca = Math.min(1, (cn - 0.56) * 5)
        r = r * (1 - ca) + 250 * ca; gg = gg * (1 - ca) + 250 * ca; b = b * (1 - ca) + 252 * ca
      }
      const i = (y * W + x) * 4
      img.data[i] = r; img.data[i + 1] = gg; img.data[i + 2] = b; img.data[i + 3] = 255
    }
  }
  g.putImageData(img, 0, 0)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// —— 回收船甲板：灰色 + 「长征」着陆标识 ——
export function deckTexture(): THREE.Texture {
  const { c, g } = cv(1024, 1024)
  g.fillStyle = '#5b6168'; g.fillRect(0, 0, 1024, 1024)
  g.strokeStyle = '#4a4f55'; g.lineWidth = 4
  for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(1024, i * 64); g.stroke() }
  // 黄色边框
  g.strokeStyle = '#f0c020'; g.lineWidth = 18; g.strokeRect(40, 40, 944, 944)
  // 中心圆环
  g.strokeStyle = '#ffffff'; g.lineWidth = 26
  g.beginPath(); g.arc(512, 512, 330, 0, Math.PI * 2); g.stroke()
  g.beginPath(); g.arc(512, 512, 90, 0, Math.PI * 2); g.stroke()
  // 十字
  g.lineWidth = 20
  g.beginPath(); g.moveTo(512 - 250, 512); g.lineTo(512 - 130, 512); g.stroke()
  g.beginPath(); g.moveTo(512 + 130, 512); g.lineTo(512 + 250, 512); g.stroke()
  g.beginPath(); g.moveTo(512, 512 - 250); g.lineTo(512, 512 - 130); g.stroke()
  g.beginPath(); g.moveTo(512, 512 + 130); g.lineTo(512, 512 + 250); g.stroke()
  // 「长征」
  g.fillStyle = '#ffffff'; g.font = 'bold 190px "Microsoft YaHei", sans-serif'; g.textAlign = 'center'
  g.fillText('长', 512, 460); g.fillText('征', 512, 680)
  return tex(c)
}

export function bridgeTexture(): THREE.Texture {
  const { c, g } = cv(512, 256)
  g.fillStyle = '#d8dde2'; g.fillRect(0, 0, 512, 256)
  g.fillStyle = '#1a2733'
  for (let i = 0; i < 6; i++) g.fillRect(30 + i * 80, 50, 56, 70)
  g.fillStyle = '#9aa2aa'; g.fillRect(0, 200, 512, 56)
  return tex(c)
}

// —— 软圆点精灵（粒子/光晕）——
export function spotTexture(): THREE.Texture {
  const { c, g } = cv(128, 128)
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  gr.addColorStop(0, 'rgba(255,255,255,1)')
  gr.addColorStop(0.35, 'rgba(255,255,255,0.55)')
  gr.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}
