import { ReactNode } from 'react'

/**
 * Shared atoms for the Aman-matched storefront.
 *
 * Design language (sampled 1:1 from amanherbals.com, Shopify "Horizon"):
 *   • canvas #ffffff · ink #262626 / #000 · brand accent teal #108474
 *   • discount red #EB001B · neutrals #f9fafb / #f2f2f2 / #DFDFDF
 *   • body & headings Helvetica/Arial · accent Inter · no serif, no gold, no gradients
 */

/** A small uppercase teal label that sits above a section title. */
export function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-block text-xs font-semibold tracking-[0.2em] uppercase ${
        light ? 'text-white/80' : 'text-gold-600'
      }`}
    >
      {children}
    </span>
  )
}

/** A short centered teal hairline used as a divider. */
export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="block h-px w-10 bg-gold-500/40" />
      <span className="block w-1.5 h-1.5 rotate-45 bg-gold-500" />
      <span className="block h-px w-10 bg-gold-500/40" />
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

/** Reusable section heading: teal kicker + sans-serif title (600) + subtitle. */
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
        className={`text-3xl md:text-4xl lg:text-[2.75rem] font-sans font-semibold tracking-tight leading-tight ${
          light ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-2xl text-base md:text-lg leading-relaxed ${
            light ? 'text-white/70' : 'text-gray-500'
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
  /** Light variant: teal-on-dark band. Default matches Aman's light header band. */
  dark?: boolean
}

/**
 * Subpage header band. Aman's subpages use a clean light band (white / soft
 * gray) with a small breadcrumb and a large sans-serif title — no botanical
 * texture and no glow. `dark` keeps the white-on-ink variant where used.
 */
export function PageHeader({ kicker, title, subtitle, crumbs, dark = false }: PageHeaderProps) {
  return (
    <section className={`relative overflow-hidden ${dark ? 'bg-primary-950' : 'bg-cream'}`}>
      <div
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 ${
          dark ? '' : 'border-b border-gray-100'
        }`}
      >
        {crumbs && crumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs md:text-sm mb-4"
          >
            {crumbs.map((crumb, i) => (
              <span key={crumb} className="flex items-center gap-2">
                {i > 0 && (
                  <span className={`h-1 w-1 rounded-full ${dark ? 'bg-white/40' : 'bg-gold-500/50'}`} />
                )}
                <span className={i === crumbs.length - 1 ? (dark ? 'text-white' : 'text-gold-600 font-medium') : dark ? 'text-white/50' : 'text-gray-400'}>
                  {crumb}
                </span>
              </span>
            ))}
          </nav>
        )}

        {kicker && <Kicker light={dark}>{kicker}</Kicker>}
        <h1
          className={`text-3xl md:text-5xl font-sans font-semibold tracking-tight leading-tight mt-2.5 ${
            dark ? 'text-white' : 'text-gray-900'
          }`}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={`max-w-2xl mt-3 text-base md:text-lg leading-relaxed ${
              dark ? 'text-white/70' : 'text-gray-500'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
