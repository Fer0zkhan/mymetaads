import { useEffect, useRef } from 'react'

interface ScratchPoint {
  x: number
  y: number
  angle: number
  length: number
  time: number
}

export function ScratchGlowOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const scratchRef = useRef<ScratchPoint[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let prevX = -1
    let prevY = -1

    const onMove = (e: MouseEvent) => {
      let angle = 0
      if (prevX >= 0 && prevY >= 0) {
        angle = Math.atan2(e.clientY - prevY, e.clientX - prevX)
      } else {
        angle = Math.random() * Math.PI
      }
      prevX = e.clientX
      prevY = e.clientY

      scratchRef.current.push({
        x: e.clientX,
        y: e.clientY,
        angle,
        length: 12 + Math.random() * 16,
        time: performance.now(),
      })
      if (scratchRef.current.length > 200) {
        scratchRef.current = scratchRef.current.slice(-200)
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })

    let rafId = 0
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const now = performance.now()
      scratchRef.current = scratchRef.current.filter(p => now - p.time < 1000)

      for (const p of scratchRef.current) {
        const age = now - p.time
        const opacity = 1 - age / 1000
        const dx = Math.cos(p.angle) * p.length * 0.5
        const dy = Math.sin(p.angle) * p.length * 0.5

        ctx.save()
        ctx.globalAlpha = opacity
        ctx.shadowBlur = 16
        ctx.shadowColor = '#3b82f6'
        ctx.strokeStyle = '#3b82f6'
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.moveTo(p.x - dx, p.y - dy)
        ctx.lineTo(p.x + dx, p.y + dy)
        ctx.stroke()
        ctx.restore()
      }

      rafId = requestAnimationFrame(render)
    }
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  )
}
