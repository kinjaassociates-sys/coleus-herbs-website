// Instagram section config.
//
// COMPLIANCE NOTES (read before editing):
// - Only GENUINE posts are shown. Each post's `url` must point to a real
//   post/page on the official @coleusherbs account. No invented links.
// - Follower / post counts are NOT displayed unless you explicitly provide
//   VERIFIED numbers in `profile.stats` below. When `stats` is omitted the
//   section never shows any engagement figures, so the site cannot publish
//   invented or outdated counts.
// - No Instagram access tokens are used and no scraping happens. This is a
//   manually managed gallery built from product images already on this site.

export interface InstagramPost {
  /** Local image used for the grid thumbnail (from public/images). */
  image: string
  /** The real Instagram destination this thumbnail opens. */
  url: string
  /** Accessible label for screen readers / hover. */
  alt: string
}

export interface InstagramProfile {
  handle: string
  profileUrl: string
  displayName?: string
  bio?: string
  /**
   * Verified public counts. Keep these only when the numbers are
   * genuine and current. Omit the whole `stats` object (or a field) to
   * stop showing that figure.
   */
  stats?: {
    posts?: number
    followers?: number
  }
}

export const INSTAGRAM_PROFILE: InstagramProfile = {
  handle: '@coleus_herbs',
  profileUrl: 'https://www.instagram.com/coleus_herbs/',
  displayName: 'Coleus Herbs Pvt. Ltd.',
  bio: 'Manufacturer & Exporter · Natural Mehandi | Skin Care | Personal Care · Certified Quality Products · Worldwide Export',
  // Verified public counts as seen on the profile on 2026-07-08.
  // The follower count is genuine; the total post count is not publicly
  // listed on the profile, so it is intentionally NOT displayed.
  // Update these occasionally (or remove `stats` to hide counts entirely).
  stats: {
    followers: 414,
  },
}

// Until specific post URLs are supplied, every thumbnail safely opens the
// official profile (a real, existing URL). Replace `url` with the exact post
// link when genuine post URLs are provided.
const PROFILE_URL = INSTAGRAM_PROFILE.profileUrl

export const INSTAGRAM_POSTS: InstagramPost[] = [
  { image: '/images/products/neem-powder.jpg', url: PROFILE_URL, alt: 'Neem Powder' },
  { image: '/images/products/amla-powder.jpg', url: PROFILE_URL, alt: 'Amla Powder' },
  { image: '/images/products/ashwagandha-powder.jpg', url: PROFILE_URL, alt: 'Ashwagandha Powder' },
  { image: '/images/products/moringa-powder.jpg', url: PROFILE_URL, alt: 'Moringa Powder' },
  { image: '/images/products/tulsi-powder.jpg', url: PROFILE_URL, alt: 'Tulsi Powder' },
  { image: '/images/products/mehndi-powder.jpg', url: PROFILE_URL, alt: 'Mehndi Powder' },
  { image: '/images/products/multani-mitti.jpg', url: PROFILE_URL, alt: 'Multani Mitti' },
  { image: '/images/products/shikakai-powder.jpg', url: PROFILE_URL, alt: 'Shikakai Powder' },
  { image: '/images/products/rosemary-leaves.jpg', url: PROFILE_URL, alt: 'Rosemary Leaves' },
]
