import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const SIZE = 560

/**
 * Fixed, purely decorative background: faint grid, two slowly drifting blobs and a
 * purple glow that eases toward the pointer. Only transforms are animated.
 */
export default function AuroraBackground() {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 45, damping: 22, mass: 1.2 })
  const sy = useSpring(y, { stiffness: 45, damping: 22, mass: 1.2 })

  useEffect(() => {
    x.jump(window.innerWidth * 0.7 - SIZE / 2)
    y.jump(window.innerHeight * 0.25 - SIZE / 2)
    if (reduce) return
    const move = (e) => {
      x.set(e.clientX - SIZE / 2)
      y.set(e.clientY - SIZE / 2)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduce, x, y])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="blob -left-32 top-[10%] size-[420px] bg-accent-violet/20" />
      <div className="blob -right-24 top-[45%] size-[380px] bg-accent-blue/15 [animation-delay:-8s]" />
      <motion.div
        style={{
          x: sx,
          y: sy,
          width: SIZE,
          height: SIZE,
          background: 'radial-gradient(circle, rgb(139 92 246 / 0.22), rgb(96 165 250 / 0.08) 45%, transparent 68%)',
        }}
        className="absolute left-0 top-0 rounded-full will-change-transform"
      />
    </div>
  )
}
