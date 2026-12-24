import { useEffect, useRef } from 'react'
import useTheme from '../../hooks/useTheme.js'

function ParticleWave() {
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
    let time = 0
    const pointer = { x: 0, y: 0, active: false }
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const color = theme === 'dark' ? '#C5A47E' : '#9B7958'
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)

    function resize() {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    function trackPointer(event) {
      const bounds = canvas.getBoundingClientRect()
      pointer.x = event.clientX - bounds.left
      pointer.y = event.clientY - bounds.top
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= width &&
        pointer.y >= 0 &&
        pointer.y <= height
    }

    function draw(timestamp) {
      if (!isVisible) return

      if (!reducedMotion) time = timestamp * 0.00055
      context.clearRect(0, 0, width, height)

      const horizontalStep = width < 600 ? 10 : 12
      const verticalStep = width < 600 ? 10 : 12
      const overscanX = width * 0.15
      const overscanY = height * 0.15
      const gridLeft = -overscanX
      const gridTop = -overscanY
      const gridRight = width + overscanX
      const gridBottom = height + overscanY
      const columns = Math.ceil((gridRight - gridLeft) / horizontalStep)
      const rows = Math.ceil((gridBottom - gridTop) / verticalStep)
      const surfaceAmplitude = width < 600 ? 14 : 20
      const centerX = width / 2
      const vanishingY = height * 0.08

      for (let column = 0; column <= columns; column += 1) {
        const baseX = gridLeft + column * horizontalStep

        for (let row = 0; row <= rows; row += 1) {
          const baseY = gridTop + row * verticalStep
          const rowDepth = Math.max(
            0,
            Math.min(1, (baseY - gridTop) / Math.max(gridBottom - gridTop, 1)),
          )
          const perspective = 0.72 + rowDepth * 0.28
          const phaseX = baseX * 0.012 + time
          const phaseY = baseY * 0.021 - time * 0.8
          const wave = Math.sin(phaseX) * Math.cos(phaseY)
          const waveHeight = wave * surfaceAmplitude
          const slopeX =
            surfaceAmplitude * 0.012 * Math.cos(phaseX) * Math.cos(phaseY)
          const slopeY =
            -surfaceAmplitude * 0.021 * Math.sin(phaseX) * Math.sin(phaseY)
          const normalLength = Math.sqrt(slopeX ** 2 + slopeY ** 2 + 1)
          const lighting = Math.max(
            0.15,
            Math.min(1, (0.78 + slopeX * 0.42 + slopeY * 0.3) / normalLength),
          )
          let x =
            centerX +
            (baseX - centerX) * perspective +
            Math.sin(phaseY) * 4 * rowDepth
          let y =
            vanishingY +
            (baseY - vanishingY) * perspective -
            waveHeight * (0.55 + rowDepth)

          if (pointer.active) {
            const distanceX = x - pointer.x
            const distanceY = y - pointer.y
            const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY)

            if (distance < 135 && distance > 0) {
              const force = ((135 - distance) / 135) * 16
              x += (distanceX / distance) * force
              y += (distanceY / distance) * force
            }
          }

          const depth = (wave + 1) / 2
          const radius = (0.8 + lighting * 0.7 + depth * 0.35) * perspective
          context.globalAlpha = 0.72 + lighting * 0.28
          context.fillStyle = color
          context.beginPath()
          context.arc(x, y, radius, 0, Math.PI * 2)
          context.fill()
        }
      }

      context.globalAlpha = 1

      if (!reducedMotion) frameId = window.requestAnimationFrame(draw)
    }

    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting

      if (isVisible && !reducedMotion) {
        cancelAnimationFrame(frameId)
        frameId = requestAnimationFrame(draw)
      }
    })

    resizeObserver.observe(canvas)
    intersectionObserver.observe(canvas)
    window.addEventListener('pointermove', trackPointer, { passive: true })
    resize()
    draw(0)

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', trackPointer)
    }
  }, [theme])

  return <canvas aria-hidden="true" className="particle-wave" ref={canvasRef} />
}

export default ParticleWave
