// 无头全任务回归测试：验证入轨 + 一级回收
import { Sim } from '../src/sim/Simulation'

const sim = new Sim()
sim.start()
let evn = 0
let lastLog = 0
for (let i = 0; i < 400000; i++) {
  const dt = sim.needFineDt() ? 0.005 : 0.02
  sim.step(dt)
  while (evn < sim.events.length) {
    const e = sim.events[evn++]
    console.log(`[EV] T${e.t >= 0 ? '+' : ''}${e.t.toFixed(1)}  ${e.text}`)
  }
  if (sim.t - lastLog >= 20) {
    lastLog = sim.t
    const c = sim.core
    const s1 = sim.s1
    console.log(`t=${sim.t.toFixed(0)} core[${c.phase}] h=${(c.alt / 1000).toFixed(1)}km v=${c.vmag.toFixed(0)} q=${(c.q / 1000).toFixed(1)}kPa s1P=${(sim.s1Prop / 1000).toFixed(1)}t s2P=${(sim.s2Prop / 1000).toFixed(1)}t` +
      (s1 ? ` | s1[${s1.phase}] h=${(s1.alt / 1000).toFixed(1)}km v=${s1.vmag.toFixed(0)} x=${(s1.pos.x / 1000).toFixed(1)}km vv=${s1.vv.toFixed(0)}` : ''))
  }
  if (sim.missionDone && sim.core.phase === 'ORBIT') break
  if (sim.t > 2500) { console.log('TIMEOUT'); break }
}
const el = sim.s2Elems
console.log('=== 结果 ===')
console.log('轨道:', el ? `${(el.periAlt / 1000).toFixed(0)} x ${(el.apoAlt / 1000).toFixed(0)} km` : 'N/A')
console.log('一级:', sim.s1?.phase, '成功=', sim.landedOk, '船位x=', (sim.ship.x / 1000).toFixed(1), 'km')
console.log('剩余燃料 一级', (sim.s1Prop / 1000).toFixed(1), 't 二级', (sim.s2Prop / 1000).toFixed(1), 't')
