// Instagram section config.
//
// COMPLIANCE NOTES (read before editing):
// - The gallery shows GENUINE posts from the official @coleus_herbs profile,
//   rendered with Instagram's OFFICIAL /embed/ endpoints (no API tokens, no
//   scraping). Each tile is the actual post/reel — not a website product
//   image, stock photo, or invented post.
// - Each entry's `url` is a real post link taken from the public profile.
//   To swap in newer posts, copy real links from the profile — never invent
//   permalinks.
// - Follower / post counts are NOT displayed unless you explicitly provide
//   VERIFIED numbers in `stats` below. Omit `stats` to hide counts entirely.

export interface InstagramPost {
  /** The real Instagram post URL (from the official @coleus_herbs profile). */
  url: string
  /** Official Instagram embed endpoint that renders the actual post/reel. */
  embedUrl: string
  /** Whether this post is a Reel or a photo post. */
  type: 'reel' | 'post'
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
  // Verified on the public profile (2026-07-08). The official embeds may
  // show a slightly older snapshot of this figure — keep `stats` only while
  // it matches the profile, otherwise remove it.
  stats: {
    followers: 414,
  },
}

// Genuine posts from the official profile, verified via the public profile
// and Instagram's official embeds (newest first, 2026-07-08).
export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    url: 'https://www.instagram.com/reel/Dg5hKuwJuTj/',
    embedUrl: 'https://www.instagram.com/reel/Dg5hKuwJuTj/embed/captioned/',
    type: 'reel',
  },
  {
    url: 'https://www.instagram.com/reel/DgxPcRZJ5ks/',
    embedUrl: 'https://www.instagram.com/reel/DgxPcRZJ5ks/embed/captioned/',
    type: 'reel',
  },
  {
    url: 'https://www.instagram.com/p/DgvKpSuJ8Ob/',
    embedUrl: 'https://www.instagram.com/p/DgvKpSuJ8Ob/embed/captioned/',
    type: 'post',
  },
  {
    url: 'https://www.instagram.com/reel/Dgu-quzp1ug/',
    embedUrl: 'https://www.instagram.com/reel/Dgu-quzp1ug/embed/captioned/',
    type: 'reel',
  },
  {
    url: 'https://www.instagram.com/reel/DgsIN2dpaB0/',
    embedUrl: 'https://www.instagram.com/reel/DgsIN2dpaB0/embed/captioned/',
    type: 'reel',
  },
  {
    url: 'https://www.instagram.com/reel/Dgq-l3qocah/',
    embedUrl: 'https://www.instagram.com/reel/Dgq-l3qocah/embed/captioned/',
    type: 'reel',
  },
  {
    url: 'https://www.instagram.com/reel/Dgp_fmQpNlW/',
    embedUrl: 'https://www.instagram.com/reel/Dgp_fmQpNlW/embed/captioned/',
    type: 'reel',
  },
  {
    url: 'https://www.instagram.com/reel/Dgp87qGp9ta/',
    embedUrl: 'https://www.instagram.com/reel/Dgp87qGp9ta/embed/captioned/',
    type: 'reel',
  },
  {
    url: 'https://www.instagram.com/p/DGh3oFpPyvx/',
    embedUrl: 'https://www.instagram.com/p/DGh3oFpPyvx/embed/captioned/',
    type: 'post',
  },
]
