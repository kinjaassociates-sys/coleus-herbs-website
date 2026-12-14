'use client'

import Image from 'next/image'
import { FaInstagram } from 'react-icons/fa'
import { INSTAGRAM_PROFILE, INSTAGRAM_POSTS } from '@/lib/instagram'

export default function InstagramFeed() {
  const { handle, profileUrl, displayName, bio, stats } = INSTAGRAM_PROFILE

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-medium text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
            Follow Our Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            As Seen on Instagram
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A live look at what we publish on Instagram — genuine posts and reels from our official account.
          </p>
        </div>

        {/* Profile Card */}
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block mx-auto max-w-2xl bg-gradient-to-br from-[#833ab4] via-[#fd1b1f] to-[#fcb045] rounded-2xl p-px shadow-lg hover:shadow-xl transition-shadow mb-10 group"
        >
          <div className="bg-white rounded-2xl px-6 py-6 md:px-8 flex flex-col sm:flex-row items-center gap-5">
            {/* Avatar */}
            <div className="shrink-0 rounded-full bg-gradient-to-br from-[#833ab4] via-[#fd1b1f] to-[#fcb045] p-1">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden bg-white flex items-center justify-center">
                <Image
                  src="/images/logo.webp"
                  alt="Coleus Herbs logo"
                  width={80}
                  height={80}
                  className="w-full h-full object-contain p-1.5"
                />
              </div>
            </div>

            {/* Handle + stats */}
            <div className="flex-1 text-center sm:text-left">
              <p className="text-lg md:text-xl font-bold text-gray-900">{handle}</p>
              <p className="text-sm text-gray-500 mt-0.5">{displayName}</p>
              {bio && (
                <p className="text-xs text-gray-500 mt-1.5 max-w-md leading-relaxed">{bio}</p>
              )}
              <div className="flex items-center justify-center sm:justify-start gap-6 mt-3 text-sm">
                {stats?.followers != null && (
                  <div>
                    <span className="font-bold text-gray-900">{stats.followers.toLocaleString()}</span>{' '}
                    <span className="text-gray-500">Followers</span>
                  </div>
                )}
                {stats?.posts != null && (
                  <div>
                    <span className="font-bold text-gray-900">{stats.posts.toLocaleString()}</span>{' '}
                    <span className="text-gray-500">Posts</span>
                  </div>
                )}
              </div>
            </div>

            {/* Follow Button */}
            <div className="w-full sm:w-auto">
              <span className="inline-flex items-center gap-2 w-full sm:w-auto justify-center bg-gray-900 text-white font-semibold px-8 py-3 rounded-full group-hover:bg-black transition-colors">
                <FaInstagram size={16} />
                Follow Us on Instagram
              </span>
            </div>
          </div>
        </a>

        {/* Genuine Posts Grid — Instagram's OFFICIAL /embed/ pages in iframes.
            These render the actual post/reel (media, caption, likes) served by
            Instagram — no API tokens, no scraping, no product images. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-start">
          {INSTAGRAM_POSTS.map((post) => (
            <div
              key={post.url}
              className="relative bg-gray-50 rounded-xl overflow-hidden shadow-sm"
            >
              <iframe
                src={post.embedUrl}
                title={`Instagram ${post.type} — ${handle}`}
                loading="lazy"
                style={{
                  width: '100%',
                  height: 500,
                  border: 0,
                  display: 'block',
                }}
              />
              {/* Fallback: if the iframe is blocked, the tile stays tappable
                  straight through to the genuine post. */}
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View this ${post.type} on Instagram`}
                className="sr-only"
              />
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Posts shown are live from{' '}
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 font-semibold hover:underline"
          >
            @{INSTAGRAM_PROFILE.handle.replace('@', '')}
          </a>{' '}
          — tap any post to open it on Instagram.
        </p>
      </div>
    </section>
  )
}
