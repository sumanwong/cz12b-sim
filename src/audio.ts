// 简易程序化音频：发动机轰鸣（滤波噪声）+ 事件提示音
export class AudioSys {
  private ctx: AudioContext | null = null
  private gain: GainNode | null = null
  private filter: BiquadFilterNode | null = null
  muted = false

  init() {
    if (this.ctx) return
    try {
      this.ctx = new AudioContext()
      const len = this.ctx.sampleRate * 2
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
      const d = buf.getChannelData(0)
      let last = 0
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1
        last = (last + 0.03 * w) / 1.03
        d[i] = last * 4.5
      }
      const src = this.ctx.createBufferSource()
      src.buffer = buf; src.loop = true
      this.filter = this.ctx.createBiquadFilter()
      this.filter.type = 'lowpass'; this.filter.frequency.value = 220
      this.gain = this.ctx.createGain(); this.gain.gain.value = 0
      src.connect(this.filter).connect(this.gain).connect(this.ctx.destination)
      src.start()
    } catch { /* ignore */ }
  }

  setRumble(level: number) {
    if (!this.gain || !this.ctx) return
    const v = this.muted ? 0 : Math.min(0.6, level)
    this.gain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.15)
    if (this.filter) this.filter.frequency.setTargetAtTime(160 + level * 500, this.ctx.currentTime, 0.2)
  }

  blip(freq = 880) {
    if (!this.ctx || this.muted) return
    const o = this.ctx.createOscillator(), g = this.ctx.createGain()
    o.type = 'sine'; o.frequency.value = freq
    g.gain.setValueAtTime(0.12, this.ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.25)
    o.connect(g).connect(this.ctx.destination)
    o.start(); o.stop(this.ctx.currentTime + 0.3)
  }
}
export const audio = new AudioSys()
