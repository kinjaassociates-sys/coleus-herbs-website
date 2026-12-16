import { ReactNode } from 'react'

/**
 * Shared atoms for the luxury "Heritage Botanical" layer.
 *
 * Design language: deep forest-green canvas, warm ivory sections, muted-gold
 * hairline accents, Playfair Display serif for headings + Inter for body.
 * Gold is an accent only (hairlines, labels, small CTAs) — never a fill.
 *
 * Every luxury component lives under src/components/luxury/ so a full
 * rollback of the premium design = delete this folder + revert page.tsx.
 */

/** A small uppercase gold label that sits above a section title. */
export function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-block text-xs font-semibold tracking-[0.3em] uppercase ${
        light ? 'text-gold-300' : 'text-gold-600'
      }`}
    >
      {children}
    </span>
  )
}

/** A short centered gold hairline used as a divider. */
export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="block h-px w-10 bg-gold-400/60" />
      <span className="block w-1.5 h-1.5 rotate-45 bg-gold-500" />
      <span className="block h-px w-10 bg-gold-400/60" />
    </div>
  )
}

interface SectionHeadingProps {
  kicker?: string
  title: string
  subtitle?: string
  light?: boolean
  align?: 'center' | 'left'
  className?: string
}

/** Reusable premium section heading: gold kicker + serif title + subtitle. */
export function SectionHeading({
  kicker,
  title,
  subtitle,
  light = false,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  return (
    <div className={`flex flex-col ${alignClass} gap-3 mb-12 ${className}`}>
      {kicker && <Kicker light={light}>{kicker}</Kicker>}
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.75rem] font-serif font-semibold leading-tight ${
          light ? 'text-ivory' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-2xl text-base md:text-lg leading-relaxed ${
            light ? 'text-ivory/70' : 'text-gray-500'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
