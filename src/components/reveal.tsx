import { useEffect, useState, type ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

/**
 * Fades content up as it enters the viewport, once, so sections settle in
 * while scrolling without re-animating on the way back. Reduced-motion
 * users get a plain wrapper with no transform at all. Until mount the
 * wrapper is also plain: framer-motion bakes its hidden initial state
 * into prerendered HTML, which would leave content invisible for no-JS
 * readers, so the motion wrapper only exists on the client after mount.
 */
export interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export default function Reveal({
  children,
  delay = 0,
  className,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (shouldReduceMotion || !isMounted) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}
