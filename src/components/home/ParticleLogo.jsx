import { useEffect, useRef } from 'react'
import useTheme from '../../hooks/useTheme.js'

function ParticleLogo() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')

    if (!canvas || !context) return undefined

    let width = 0
    let height = 0
    let frameId = 0
    let isVisible = true
    let burst = 0
    let pointerX = -1000
    let pointerY = -1000
    const particles = []
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
    const color = theme === 'dark' ? '#C5A47E' : '#9B7958'
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    function createParticles() {
      if (width === 0 || height === 0) return

      const sampleCanvas = document.createElement('canvas')
      sampleCanvas.width = Math.round(width)
      sampleCanvas.height = Math.round(height)
      const sampleContext = sampleCanvas.getContext('2d')

      if (!sampleContext) return

      const fontSize = Math.min(width * 0.24, height * 0.68, 230)
      sampleContext.fillStyle = '#fff'
      sampleContext.font = `900 ${fontSize}px Arial, sans-serif`
      sampleContext.textAlign = 'center'
      sampleContext.textBaseline = 'middle'
      sampleContext.fillText('SOLE', width / 2, height / 2)

      const pixels = sampleContext.getImageData(0, 0, width, height).data
      const step = width < 600 ? 5 : 6
      particles.length = 0

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = pixels[(y * width + x) * 4 + 3]

          if (alpha > 100) {
            particles.push({
              x: Math.random() * width,
              y: Math.random() * height,
              targetX: x,
              targetY: y,
              velocityX: 0,
              velocityY: 0,
              size: 1 + Math.random() * 1.35,
            })
          }
        }
      }
    }

    function resize() {
      const bounds = canvas.getBoundingClientRect()
      width = Math.round(bounds.width)
      height = Math.round(bounds.height)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      if (width === 0 || height === 0) return

      createParticles()
      draw()
    }

    function draw() {
      if (!isVisible) return

      context.clearRect(0, 0, width, height)
      context.fillStyle = color

      for (const particle of particles) {
        const mouseX = particle.x - pointerX
        const mouseY = particle.y - pointerY
        const distance = Math.sqrt(mouseX * mouseX + mouseY * mouseY)
        let targetX = particle.targetX
        let targetY = particle.targetY

        if (distance < 115 && distance > 0) {
          const force = ((115 - distance) / 115) * 42
          targetX += (mouseX / distance) * force
          targetY += (mouseY / distance) * force
        }

        particle.velocityX += (targetX - particle.x) * 0.045
        particle.velocityY += (targetY - particle.y) * 0.045
        particle.velocityX *= 0.82
        particle.velocityY *= 0.82
        particle.x += particle.velocityX
        particle.y += particle.velocityY

        if (burst > 0.015) {
          particle.x += particle.velocityX * burst
          particle.y += particle.velocityY * burst
        }

        context.beginPath()
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        context.fill()
      }

      burst *= 0.94
      if (!reducedMotion || burst > 0.015) {
        frameId = requestAnimationFrame(draw)
      }
    }

    function trackPointer(event) {
      const bounds = canvas.getBoundingClientRect()
      pointerX = event.clientX - bounds.left
      pointerY = event.clientY - bounds.top

      if (reducedMotion) {
        cancelAnimationFrame(frameId)
        frameId = requestAnimationFrame(draw)
      }
    }

    function clearPointer() {
      pointerX = -1000
      pointerY = -1000
    }

    function scatter(event) {
      const bounds = canvas.getBoundingClientRect()
      const originX = event.clientX - bounds.left
      const originY = event.clientY - bounds.top
      burst = 1

      for (const particle of particles) {
        const directionX = particle.x - originX
        const directionY = particle.y - originY
        const distance = Math.sqrt(directionX * directionX + directionY * directionY) || 1
        const strength = 7 + Math.random() * 6
        particle.velocityX += (directionX / distance) * strength
        particle.velocityY += (directionY / distance) * strength
      }

      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(draw)
    }

    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting

      if (isVisible) {
        cancelAnimationFrame(frameId)
        frameId = requestAnimationFrame(draw)
      } else {
        cancelAnimationFrame(frameId)
      }
    })

    resizeObserver.observe(canvas)
    intersectionObserver.observe(canvas)
    canvas.addEventListener('pointermove', trackPointer, { passive: true })
    canvas.addEventListener('pointerleave', clearPointer)
    canvas.addEventListener('click', scatter)
    resize()

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      canvas.removeEventListener('pointermove', trackPointer)
      canvas.removeEventListener('pointerleave', clearPointer)
      canvas.removeEventListener('click', scatter)
    }
  }, [theme])

  return (
    <section aria-label="SOLE brand mark" className="particle-logo-section">
      <button
        aria-label="Click to scatter the SOLE particle logo"
        className="particle-logo-button"
        type="button"
      >
        <canvas aria-hidden="true" className="particle-logo" ref={canvasRef} />
      </button>
      <p className="particle-logo-tagline">EVERY STEP MATTERS.</p>
    </section>
  )
}

export default ParticleLogo
