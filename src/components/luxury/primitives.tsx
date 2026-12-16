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

interface PageHeaderProps {
  kicker?: string
  title: string
  subtitle?: string
  /** Breadcrumb path, e.g. ['Home','Products','Neem Powder']. */
  crumbs?: string[]
  /** Light variant for dark (forest-green) headers. */
  dark?: boolean
}

/**
 * Premium subpage hero: a deep-forest (or ivory) band with a gold kicker, a
 * large serif title, an optional subtitle and a breadcrumb trail. Replaces the
 * old white "pt-24 hero" blocks on every subpage so the whole site shares one
 * VAHDAM-grade frame. Pure CSS + a soft botanical glow — no image required.
 */
export function PageHeader({ kicker, title, subtitle, crumbs, dark = true }: PageHeaderProps) {
  return (
    <section className={`relative overflow-hidden ${dark ? 'bg-primary-950' : 'bg-ivory'}`}>
      {/* Ambient botanical texture + gold glow */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.10] select-none">
        <div className="absolute -top-10 left-8 text-8xl">🌿</div>
        <div className="absolute bottom-4 right-10 text-7xl">🍃</div>
      </div>
      <div
        className={`absolute -top-32 -right-24 w-[26rem] h-[26rem] rounded-full blur-3xl pointer-events-none ${
          dark ? 'bg-gold-500/10' : 'bg-gold-300/20'
        }`}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        {crumbs && crumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs md:text-sm mb-5"
          >
            {crumbs.map((crumb, i) => (
              <span key={crumb} className="flex items-center gap-2">
                {i > 0 && <span className={`h-1 w-1 rounded-full ${dark ? 'bg-gold-400/60' : 'bg-gold-500/60'}`} />}
                <span className={i === crumbs.length - 1 ? (dark ? 'text-gold-300' : 'text-gold-700') : dark ? 'text-ivory/50' : 'text-gray-400'}>
                  {crumb}
                </span>
              </span>
            ))}
          </nav>
        )}

        {kicker && <Kicker light={dark}>{kicker}</Kicker>}
        <h1
          className={`text-3xl md:text-5xl font-serif font-semibold leading-tight mt-3 ${
            dark ? 'text-ivory' : 'text-gray-900'
          }`}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={`max-w-2xl mt-4 text-base md:text-lg leading-relaxed ${
              dark ? 'text-ivory/70' : 'text-gray-500'
            }`}
          >
            {subtitle}
          </p>
        )}
        <GoldDivider className="mt-7 self-start" />
      </div>
    </section>
  )
}
