import { timingSafeEqual } from 'crypto'

// Admin access is guarded by a secret kept ONLY in server-side env vars:
//   REVIEW_ADMIN_TOKEN (never NEXT_PUBLIC_*)
// The token is compared with a constant-time comparison. The public client
// component fetches /api/reviews/admin/check to learn whether the current
// session is authorized; the real gate for every mutating admin route is
// this server-side check.

export function adminAuthorized(password?: string | null): boolean {
  const expected = process.env.REVIEW_ADMIN_TOKEN
  if (!expected || !password) return false
  const a = Buffer.from(String(password))
  const b = Buffer.from(expected)
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}
