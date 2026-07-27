import * as THREE from 'three'
import { spotTexture } from './textures'

// ================= GPU 粒子（环形缓冲）=================
export class ParticleSystem {
  points: THREE.Points
  private cap: number
  private idx = 0
  private aPos: THREE.BufferAttribute
  private aVel: THREE.BufferAttribute
  private aT0: THREE.BufferAttribute
  private aLife: THREE.BufferAttribute
  private aSize: THREE.BufferAttribute
  private mat: THREE.ShaderMaterial

  constructor(cap: number, opts: { colorA: THREE.Color; colorB: THREE.Color; additive?: boolean; gravity?: number; grow?: number; opacity?: number }) {
    this.cap = cap
    const geo = new THREE.BufferGeometry()
    this.aPos = new THREE.BufferAttribute(new Float32Array(cap * 3), 3)
    this.aVel = new THREE.BufferAttribute(new Float32Array(cap * 3), 3)
    this.aT0 = new THREE.BufferAttribute(new Float32Array(cap).fill(-1e9), 1)
    this.aLife = new THREE.BufferAttribute(new Float32Array(cap).fill(1), 1)
    this.aSize = new THREE.BufferAttribute(new Float32Array(cap), 1)
    geo.setAttribute('position', this.aPos)
    geo.setAttribute('aVel', this.aVel)
    geo.setAttribute('aT0', this.aT0)
    geo.setAttribute('aLife', this.aLife)
    geo.setAttribute('aSize', this.aSize)
    for (const a of [this.aPos, this.aVel, this.aT0, this.aLife, this.aSize]) a.setUsage(THREE.DynamicDrawUsage)

    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 }, uTex: { value: spotTexture() },
        uColA: { value: opts.colorA }, uColB: { value: opts.colorB },
        uGrav: { value: opts.gravity ?? 0 }, uGrow: { value: opts.grow ?? 1.5 },
        uOpa: { value: opts.opacity ?? 1 }
      },
      vertexShader: `
        attribute vec3 aVel; attribute float aT0; attribute float aLife; attribute float aSize;
        uniform float uTime; uniform float uGrav; uniform float uGrow;
        varying float vT;
        void main(){
          float t = uTime - aT0;
          vT = clamp(t / aLife, 0.0, 1.0);
          vec3 p = position + aVel * t + vec3(0.0, uGrav, 0.0) * t * t * 0.5;
          if (t < 0.0 || t > aLife) p = vec3(0.0, -1e8, 0.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float s = aSize * (1.0 + vT * uGrow);
          gl_PointSize = s * 900.0 / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D uTex; uniform vec3 uColA; uniform vec3 uColB; uniform float uOpa;
        varying float vT;
        void main(){
          vec4 tx = texture2D(uTex, gl_PointCoord);
          vec3 col = mix(uColA, uColB, vT);
          float a = tx.a * (1.0 - vT) * uOpa;
          if (a < 0.01) discard;
          gl_FragColor = vec4(col, a);
        }`
    })
    this.points = new THREE.Points(geo, this.mat)
    this.points.frustumCulled = false
  }

  emit(time: number, pos: THREE.Vector3, vel: THREE.Vector3, life: number, size: number, jitterP = 0, jitterV = 0) {
    const i = this.idx
    this.idx = (this.idx + 1) % this.cap
    this.aPos.setXYZ(i, pos.x + (Math.random() - 0.5) * jitterP, pos.y + (Math.random() - 0.5) * jitterP, pos.z + (Math.random() - 0.5) * jitterP)
    this.aVel.setXYZ(i, vel.x + (Math.random() - 0.5) * jitterV, vel.y + (Math.random() - 0.5) * jitterV, vel.z + (Math.random() - 0.5) * jitterV)
    this.aT0.setX(i, time)
    this.aLife.setX(i, life * (0.7 + Math.random() * 0.6))
    this.aSize.setX(i, size * (0.7 + Math.random() * 0.6))
    for (const a of [this.aPos, this.aVel, this.aT0, this.aLife, this.aSize]) a.needsUpdate = true
  }

  tick(time: number) { this.mat.uniforms.uTime.value = time }
}

// ================= 发动机羽流（锥体着色器 + 马赫环）=================
export function makePlume(baseR: number): { mesh: THREE.Mesh; mat: THREE.ShaderMaterial } {
  const geo = new THREE.CylinderGeometry(baseR * 0.55, baseR * 2.2, 1, 16, 8, true)
  geo.translate(0, -0.5, 0)   // 顶部在喷口
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uThr: { value: 0 }, uTime: { value: 0 }, uExpand: { value: 1 } },
    vertexShader: `
      varying vec2 vUv; uniform float uExpand; uniform float uTime;
      void main(){
        vUv = uv;
        vec3 p = position;
        float d = 1.0 - uv.y;                 // 0 喷口 → 1 尾端
        p.x *= mix(1.0, uExpand, d);
        p.z *= mix(1.0, uExpand, d);
        p.x += sin(uTime*40.0 + d*20.0) * 0.03 * d;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      varying vec2 vUv; uniform float uThr; uniform float uTime; uniform float uExpand;
      void main(){
        float d = 1.0 - vUv.y;                 // 沿羽流
        float core = pow(1.0 - d, 2.0);
        vec3 col = mix(vec3(1.0, 0.5, 0.12), vec3(1.0, 0.98, 0.9), core);
        // 马赫环：低空明显
        float rings = sin(d * 46.0 - uTime * 26.0) * 0.5 + 0.5;
        float ringAmp = exp(-d * 5.0) * (1.6 - min(uExpand, 1.6)) * 0.9;
        col += vec3(0.9, 0.85, 1.0) * rings * max(ringAmp, 0.0);
        float alpha = uThr * (1.0 - d * d) * 0.95;
        alpha *= smoothstep(0.0, 0.06, vUv.y);
        gl_FragColor = vec4(col * (0.7 + uThr), alpha);
      }`
  })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.frustumCulled = false
  return { mesh, mat }
}

// ================= 动态轨迹线 =================
export class Trail {
  line: THREE.Line
  private posAttr: THREE.BufferAttribute
  private n = 0
  private cap: number
  private last = new THREE.Vector3(1e18, 0, 0)

  constructor(color: number, cap = 6000) {
    this.cap = cap
    const geo = new THREE.BufferGeometry()
    this.posAttr = new THREE.BufferAttribute(new Float32Array(cap * 3), 3)
    geo.setAttribute('position', this.posAttr)
    geo.setDrawRange(0, 0)
    this.line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 }))
    this.line.frustumCulled = false
  }
  push(p: THREE.Vector3, minDist = 30) {
    if (this.n >= this.cap) return
    if (p.distanceTo(this.last) < minDist) return
    this.posAttr.setXYZ(this.n, p.x, p.y, p.z)
    this.n++
    this.posAttr.needsUpdate = true
    ;(this.line.geometry as THREE.BufferGeometry).setDrawRange(0, this.n)
    this.last.copy(p)
  }
}

// ================= 再入辉光精灵 =================
export function makeGlowSprite(color: number): THREE.Sprite {
  const mat = new THREE.SpriteMaterial({ map: spotTexture(), color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
  const s = new THREE.Sprite(mat)
  s.scale.setScalar(40)
  return s
}

// ================= 音爆冷凝锥 =================
export function makeShockCone(): THREE.Mesh {
  const geo = new THREE.ConeGeometry(7, 16, 24, 1, true)
  geo.translate(0, -8, 0)
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
  const m = new THREE.Mesh(geo, mat)
  m.frustumCulled = false
  return m
}
