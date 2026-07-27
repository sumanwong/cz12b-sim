import { RK, SITE, glow } from '../sim/constants'

const params = [
  ['全箭长度', `${RK.totalLen} m`],
  ['芯级直径', `${RK.dia} m`],
  ['整流罩', `Φ${RK.fairingDia} m × ${RK.fairingLen} m`],
  ['起飞质量', `${(glow() / 1000).toFixed(0)} t`],
  ['一级动力', `9 × 液氧煤油（1 中心 + 8 环形）`],
  ['一级海平面推力', `${(RK.n1 * RK.eng1SL / 1000).toFixed(0)} kN`],
  ['二级动力', `4 × ${(RK.eng2Vac / 1000).toFixed(0)} kN（真空）`],
  ['目标轨道', `${RK.targetApo / 1000} km 近圆轨道`],
  ['发射场', `${SITE.name}（${SITE.lat}°N ${SITE.lon}°E）`],
  ['回收方式', '一级海上回收船着陆（东 50 km）']
]

const mods = ['球形引力场 μ=3.986e14', '分段指数大气', '变质量火箭方程', '推力/比冲高度补偿',
  '重力转弯制导', '动压/过载闭环节流', 'Boostback 落点闭环', 'Hoverslam 恒减速着陆', 'GPU 粒子特效', '轨道根数解算']

export function StartScreen({ onIgnite }: { onIgnite: () => void }) {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at 50% 120%, rgba(20,40,90,.85), rgba(2,4,10,.94))' }}>
      <div className="max-w-3xl w-[92%] text-center">
        <div className="text-[13px] tracking-[0.5em] text-sky-400/80 mb-2">CHINA AEROSPACE · FULL MISSION SIMULATION</div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-1">长征十二号乙 <span className="text-sky-400">CZ-12B</span></h1>
        <div className="text-slate-300 mb-6">可回收运载火箭 · 全任务物理仿真</div>

        <div className="hud-panel p-4 mb-4 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 text-left text-[13px]">
          {params.map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-sky-900/40 py-1">
              <span className="text-slate-400">{k}</span><span className="text-sky-200 mono ml-2">{v}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {mods.map(m => (
            <span key={m} className="px-2.5 py-1 rounded-full text-[11px] bg-sky-500/10 border border-sky-500/30 text-sky-300">{m}</span>
          ))}
        </div>

        <button onClick={onIgnite}
          className="ignite-btn px-14 py-4 rounded-xl text-xl font-bold text-white tracking-widest cursor-pointer
                     bg-gradient-to-b from-red-500 to-red-700 hover:from-red-400 hover:to-red-600 active:scale-95 transition">
          点火发射 IGNITION
        </button>
        <div className="text-slate-500 text-xs mt-4">T-8s 程序启动 · 滚轮缩放 · 底部控制条切换相机/倍率</div>
      </div>
    </div>
  )
}
