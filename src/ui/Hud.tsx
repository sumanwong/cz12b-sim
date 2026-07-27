import { useEffect, useRef } from 'react'
import { useSim } from '../store'
import { world } from '../gfx/World'

function fmtT(t: number) {
  const sign = t < 0 ? '-' : '+'
  const a = Math.abs(t)
  const m = Math.floor(a / 60), s = Math.floor(a % 60)
  return `T${sign}${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
const PHASE_CN: Record<string, string> = {
  PAD: '发射前程序', ASCENT: '一级上升', MECO: 'MECO / 待分离', S2_WAIT: '级间滑行',
  S2_BURN1: '二级一段燃烧', COAST1: '滑行至远地点', S2_BURN2: '二级圆化燃烧', ORBIT: '在轨',
  FLIP: '一级调姿', BOOSTBACK: '返场点火', COAST: '惯性滑行', ENTRY: '再入减速',
  DESCENT: '气动下降', LANDING: '着陆点火', LANDED: '回收成功', FAILED: '硬着陆'
}

function Chart({ hist }: { hist: { t: number[]; alt: number[]; vel: number[] } }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current; if (!cv) return
    const g = cv.getContext('2d')!; const W = cv.width, H = cv.height
    g.clearRect(0, 0, W, H)
    const n = hist.t.length; if (n < 2) return
    const maxA = Math.max(...hist.alt, 1), maxV = Math.max(...hist.vel, 1)
    const draw = (arr: number[], mx: number, color: string) => {
      g.strokeStyle = color; g.lineWidth = 1.5; g.beginPath()
      for (let i = 0; i < n; i++) {
        const x = i / (n - 1) * W, y = H - arr[i] / mx * (H - 6) - 3
        i ? g.lineTo(x, y) : g.moveTo(x, y)
      }
      g.stroke()
    }
    draw(hist.alt, maxA, '#38bdf8'); draw(hist.vel, maxV, '#fb923c')
  })
  return <canvas ref={ref} width={230} height={64} className="w-full" />
}

export function Hud() {
  const s = useSim()
  const tm = s.telem
  const logRef = useRef<HTMLDivElement>(null)
  useEffect(() => { logRef.current?.scrollTo(0, 1e6) }, [s.events.length])

  const bar = (pct: number, color: string) => (
    <div className="h-1.5 bg-slate-800 rounded overflow-hidden flex-1">
      <div className="h-full rounded" style={{ width: `${Math.max(0, Math.min(100, pct))}%`, background: color }} />
    </div>
  )
  const btn = 'px-2 py-1 rounded text-[11px] cursor-pointer border transition select-none '
  const on = 'bg-sky-500/30 border-sky-400/60 text-sky-100 '
  const off = 'bg-slate-800/50 border-slate-600/40 text-slate-300 hover:bg-slate-700/50 '

  return (
    <div className="absolute inset-0 z-10 pointer-events-none text-[12px]">
      {/* 左上：标题/阶段 */}
      <div className="absolute top-3 left-3 hud-panel px-3 py-2">
        <div className="font-bold text-white text-sm">CZ-12B 全任务仿真</div>
        <div className="text-sky-300">核心级：{PHASE_CN[s.phaseCore] ?? s.phaseCore}</div>
        {s.phaseS1 && <div className="text-orange-300">一 级：{PHASE_CN[s.phaseS1] ?? s.phaseS1}</div>}
      </div>

      {/* 顶部：任务时间 + 倍率 */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 hud-panel px-5 py-1.5 text-center">
        <span className="mono text-xl text-white font-bold">{fmtT(s.t)}</span>
        <span className="ml-3 text-amber-300 mono">{s.warp}×{s.warpAuto ? ' A' : ''}</span>
      </div>

      {/* 右上：事件日志 */}
      <div className="absolute top-3 right-3 hud-panel px-3 py-2 w-[290px]">
        <div className="text-slate-400 mb-1">事件日志</div>
        <div ref={logRef} className="log-scroll max-h-40 overflow-y-auto space-y-0.5">
          {s.events.map((e, i) => (
            <div key={i} className={e.good === false ? 'text-red-300' : 'text-sky-100'}>
              <span className="mono text-slate-500 mr-1.5">{fmtT(e.t)}</span>{e.text}
            </div>
          ))}
        </div>
      </div>

      {/* 左下：遥测面板 */}
      <div className="absolute bottom-14 left-3 hud-panel px-3 py-2 w-[250px] space-y-1">
        <div className="text-slate-400">遥测 · 核心级</div>
        <div className="grid grid-cols-2 gap-x-3 mono text-sky-100">
          <div>高度 <b className="text-white">{tm.alt < 100000 ? (tm.alt / 1000).toFixed(2) : (tm.alt / 1000).toFixed(1)}</b> km</div>
          <div>速度 <b className="text-white">{tm.vel.toFixed(0)}</b> m/s</div>
          <div>动压 <b className="text-white">{(tm.q / 1000).toFixed(1)}</b> kPa</div>
          <div>马赫 <b className="text-white">{tm.mach.toFixed(2)}</b></div>
          <div>推力 <b className="text-white">{tm.thrustKN.toFixed(0)}</b> kN</div>
          <div>节流 <b className="text-white">{(tm.throttle * 100).toFixed(0)}</b>%</div>
          <div>推重比 <b className="text-white">{tm.twr.toFixed(2)}</b></div>
          <div>垂速 <b className="text-white">{tm.vv.toFixed(0)}</b> m/s</div>
        </div>
        <div className="flex items-center gap-2 pt-1"><span className="w-14 text-slate-400">一级燃料</span>{bar(tm.s1PropPct, '#fb923c')}<span className="mono w-9 text-right">{tm.s1PropPct.toFixed(0)}%</span></div>
        <div className="flex items-center gap-2"><span className="w-14 text-slate-400">二级燃料</span>{bar(tm.s2PropPct, '#38bdf8')}<span className="mono w-9 text-right">{tm.s2PropPct.toFixed(0)}%</span></div>
        {s.s1t && <div className="text-orange-300 mono pt-1 border-t border-slate-700/60">一级 h={(s.s1t.alt / 1000).toFixed(1)}km v={s.s1t.vel.toFixed(0)}m/s</div>}
      </div>

      {/* 右下：轨道根数 + 曲线 */}
      <div className="absolute bottom-14 right-3 hud-panel px-3 py-2 w-[250px]">
        <div className="text-slate-400 mb-1">轨道根数</div>
        {s.orbit ? (
          <div className="grid grid-cols-2 gap-x-3 mono text-sky-100">
            <div>远地点 <b className="text-white">{(s.orbit.apo / 1000).toFixed(0)}</b> km</div>
            <div>近地点 <b className="text-white">{s.orbit.peri > -6000000 ? (s.orbit.peri / 1000).toFixed(0) : '—'}</b> km</div>
            <div>倾角 <b className="text-white">19.6°</b></div>
            <div>到远点 <b className="text-white">{s.orbit.tApo.toFixed(0)}</b> s</div>
          </div>
        ) : <div className="text-slate-500">亚轨道段…</div>}
        <div className="mt-1 border-t border-slate-700/60 pt-1">
          <div className="flex justify-between text-[10px] text-slate-400"><span className="text-sky-400">高度</span><span className="text-orange-400">速度</span></div>
          <Chart hist={s.hist} />
        </div>
      </div>

      {/* PiP 边框标签 */}
      {s.pip && (
        <div className="absolute pointer-events-none border border-sky-400/50 rounded-sm"
          style={{ left: 12, bottom: 292, width: 'clamp(180px, 24vw, 360px)', aspectRatio: '16/9' }}>
          <div className="absolute -top-5 left-0 text-[10px] text-sky-300 bg-slate-900/70 px-1.5 rounded">另一级视角 PiP</div>
        </div>
      )}

      {/* 重大事件横幅 */}
      {s.banner && (
        <div key={s.banner.t + s.banner.text}
          className="banner-anim absolute left-1/2 top-[22%] -translate-x-1/2 text-center pointer-events-none">
          <div className={`text-2xl md:text-3xl font-bold px-8 py-3 rounded-xl border backdrop-blur
            ${s.banner.good === false ? 'text-red-300 border-red-500/50 bg-red-950/40' : 'text-white border-sky-400/40 bg-sky-950/40'}`}>
            {s.banner.text}
          </div>
        </div>
      )}

      {/* 底部控制条 */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 hud-panel px-3 py-2 flex items-center gap-2 pointer-events-auto">
        <span className="text-slate-400">倍率</span>
        {[1, 2, 4, 8, 16].map(n => (
          <button key={n} className={btn + (!s.warpAuto && s.warp === n ? on : off)} onClick={() => world.setWarp(n)}>{n}×</button>
        ))}
        <button className={btn + (s.warpAuto ? on : off)} onClick={() => world.setAuto()}>AUTO</button>
        <span className="w-px h-4 bg-slate-600 mx-1" />
        <span className="text-slate-400">相机</span>
        {(['auto', 's1', 's2', 'pad', 'free'] as const).map(m => (
          <button key={m} className={btn + (s.camMode === m ? on : off)} onClick={() => world.setCamMode(m)}>{m.toUpperCase()}</button>
        ))}
        <span className="w-px h-4 bg-slate-600 mx-1" />
        <button className={btn + off} onClick={() => world.skip()}>跳至下一事件 ≫</button>
        <button className={btn + (s.muted ? on : off)} onClick={() => world.toggleMute()}>{s.muted ? '🔇' : '🔊'}</button>
        <button className={btn + off} onClick={() => location.reload()}>重启 ↺</button>
      </div>
    </div>
  )
}
