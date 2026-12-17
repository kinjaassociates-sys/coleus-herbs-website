/**
 * Chrome re-export — the premium site-wide header.
 *
 * Every subpage still does `import Navbar from '@/components/ui/Navbar'`;
 * this now resolves to the luxury "Heritage Botanical" header (announcement
 * bar + sticky premium nav + 9-category mega menu) so the whole site shares
 * one premium frame with the homepage. The legacy white navbar was replaced
 * by this to keep imports untouched across ~17 pages.
 *
 * The 'use client' directive travels with the target module, so this re-export
 * preserves the client boundary.
 */
export { default } from '@/components/luxury/LuxuryHeader'
