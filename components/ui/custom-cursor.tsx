'use client'
import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: -200, y: -200 })
  const ring = useRef({ x: -200, y: -200 })
  const rafRef = useRef<number>()

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    const onEnterInteractive = () => {
      ringRef.current?.classList.add('cursor-grow')
    }
    const onLeaveInteractive = () => {
      ringRef.current?.classList.remove('cursor-grow')
    }

    window.addEventListener('mousemove', onMove)

    const addListeners = () => {
      document.querySelectorAll('a, button, [role="button"], input, textarea, select, label').forEach(el => {
        el.addEventListener('mouseenter', onEnterInteractive)
        el.addEventListener('mouseleave', onLeaveInteractive)
      })
    }
    addListeners()

    function animate() {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.1
      ring.current.y += (mouse.current.y - ring.current.y) * 0.1

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`
      }

      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      {/* Trailing ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed', top: 0, left: 0,
          width: 36, height: 36,
          borderRadius: '50%',
          background: 'rgba(201,162,39,0.18)',
          border: '1.5px solid rgba(201,162,39,0.55)',
          pointerEvents: 'none',
          zIndex: 99999,
          marginLeft: -18, marginTop: -18,
          transition: 'width 0.25s ease, height 0.25s ease, margin 0.25s ease, background 0.25s ease',
          willChange: 'transform',
        }}
      />

      <style>{`
        .cursor-grow {
          width: 56px !important;
          height: 56px !important;
          margin-left: -28px !important;
          margin-top: -28px !important;
          background: rgba(201,162,39,0.12) !important;
          border-color: rgba(201,162,39,0.8) !important;
        }
      `}</style>
    </>
  )
}
