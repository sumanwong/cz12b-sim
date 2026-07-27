import { useEffect, useRef, useState } from 'react'
import { world } from './gfx/World'
import { StartScreen } from './ui/StartScreen'
import { Hud } from './ui/Hud'

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [started, setStarted] = useState(false)
  const inited = useRef(false)

  useEffect(() => {
    if (canvasRef.current && !inited.current) {
      inited.current = true
      world.init(canvasRef.current)
    }
  }, [])

  return (
    <div className="w-full h-full relative">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {started ? <Hud /> : <StartScreen onIgnite={() => { world.start(); setStarted(true) }} />}
    </div>
  )
}
