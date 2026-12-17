'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  /** Stagger delay in seconds. */
  delay?: number
  /** Initial vertical offset in px. */
  y?: number
  className?: string
  /** Render as a different element for layout control. */
  as?: 'div' | 'section' | 'li' | 'article'
}

/**
 * Scroll-reveal wrapper for the premium layer.
 *
 * Fades + rises elements into view on first scroll (once), using
 * framer-motion's `whileInView`. A single, consistent easing curve across the
 * whole site keeps the motion feeling deliberate and VAHDAM-calm — never bouncy.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 26,
  className = '',
  as = 'div',
}: RevealProps) {
  const Tag = motion[as] as any
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}
