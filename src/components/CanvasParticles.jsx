import { useEffect, useRef } from 'react'

export default function CanvasParticles() {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    let width = 0
    let height = 0
    const particles = []
    const COUNT = 44

    class Particle {
      constructor() {
        this.reset()
      }

      reset() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.vx = (Math.random() - 0.5) * 0.22
        this.vy = (Math.random() - 0.5) * 0.22
        this.radius = Math.random() * 2 + 1
        this.alpha = Math.random() * 0.45 + 0.08
      }

      update() {
        this.x += this.vx
        this.y += this.vy
        if (this.x < 0 || this.x > width) this.vx *= -1
        if (this.y < 0 || this.y > height) this.vy *= -1
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(167, 139, 250, ${this.alpha})`
        ctx.fill()
      }
    }

    function resize() {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      particles.length = 0
      for (let i = 0; i < COUNT; i += 1) {
        particles.push(new Particle())
      }
      if (reducedMotion) drawFrame(false)
    }

    resize()
    window.addEventListener('resize', resize)

    function drawFrame(updateParticles = true) {
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i]
        if (updateParticles) a.update()
        a.draw()
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 130) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(34, 211, 238, ${0.06 * (1 - dist / 130)})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }
    }

    function animate() {
      drawFrame()
      if (reducedMotion) return
      rafRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className="canvas-particles" aria-hidden="true" />
}
