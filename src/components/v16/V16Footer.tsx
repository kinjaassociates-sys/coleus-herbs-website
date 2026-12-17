'use client'

import Link from 'next/link'

export default function V16Footer({ onInfo }: { onInfo: (name: string) => void }) {
  return (
    <footer className="site-footer bg-[#121827] text-[#cbd2de] text-left py-0 font-[18px] leading-[1.5]">
      <div className="footer-grid grid grid-cols-4 gap-12 px-[5.65%] py-[66px_78px]">
        <div>
          <div className="footer-brand flex items-start gap-3.5 mb-9.5">
            <img src="/images/v16/logo.webp" alt="COLEUS" className="w-[70px] mt-[1px]" />
            <div>
              <strong className="block text-white text-[22px] leading-[1.3]">COLEUS HERBS</strong>
              <small className="text-[#54c77a] text-[14px]">PRIVATE LIMITED</small>
            </div>
          </div>
          <p className="mb-5">
            Your trusted partner in premium herbal products and natural wellness solutions. Quality, purity, and trust in every product.
          </p>
          <div className="socials flex gap-4.5 mt-7.5" aria-label="Social profiles not configured">
            <span className="w-[50px] h-[50px] bg-[#202b39] rounded-full text-white font-bold inline-grid place-items-center">f</span>
            <span className="w-[50px] h-[50px] bg-[#202b39] rounded-full text-white font-bold inline-grid place-items-center">◎</span>
            <span className="w-[50px] h-[50px] bg-[#202b39] rounded-full text-white font-bold inline-grid place-items-center">in</span>
          </div>
        </div>
        <div>
          <h3 className="text-white text-[22px] m-0 mb-[30px]">Our Products</h3>
          <div className="footer-links grid gap-4">
            {['Neem Powder', 'Ashwagandha Powder', 'Amla Powder', 'Moringa Powder', 'Tulsi Powder'].map((name) => (
              <button key={name} onClick={() => onInfo(name)} className="linklike bg-transparent border-0 p-0 text-inherit text-left font-inherit cursor-pointer hover:underline">
                {name}
              </button>
            ))}
            <Link href="/products" className="linklike hover:underline">All Products</Link>
          </div>
        </div>
        <div>
          <h3 className="text-white text-[22px] m-0 mb-[30px]">Company</h3>
          <div className="footer-links grid gap-4">
            {['About Us', 'Our Quality', 'Manufacturing', 'Why Choose Us', 'Contact Us'].map((name) => (
              <button key={name} onClick={() => onInfo(name)} className="linklike bg-transparent border-0 p-0 text-inherit text-left font-inherit cursor-pointer hover:underline">
                {name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-white text-[22px] m-0 mb-[30px]">Contact Us</h3>
          <div className="footer-contact flex gap-3.5 items-start mb-4.5">
            <svg width="20" height="24" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0 text-[#59c77c]">
              <path d="M12 1a8 8 0 0 0-8 8c0 6 8 14 8 14s8-8 8-14a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
            </svg>
            <span>
              No 25/1, 2nd Floor, Sri Sai Baba<br />
              Complex, Hospital Rd, Anchepet,<br />
              Chickpet<br />
              Bengaluru, Karnataka - 560053<br />
              India
            </span>
          </div>
          <div className="footer-contact flex gap-3.5 items-start mb-4.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0 text-[#59c77c]">
              <path d="M2 4h20v3L12 14 2 7zm0 5 10 7 10-7v11H2z" />
            </svg>
            <a href="mailto:info@coleusherbs.com" className="text-inherit no-underline hover:underline">info@coleusherbs.com</a>
          </div>
          <a
            href="mailto:info@coleusherbs.com?subject=Product%20Enquiry"
            className="enquiry inline-flex items-center gap-2.5 bg-[#159c49] text-white border-0 rounded-full px-[25px] py-[13px] font-bold no-underline mt-2 hover:bg-[#148244]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M21 11.5a9 9 0 0 1-13.5 8L3 21l1.5-4.5A9 9 0 1 1 21 11.5Z" />
              <path d="M8 7c-3 4 5 11 8 8l1-2-3-1-1 1-3-3 1-1-1-3Z" />
            </svg>
            Send Enquiry
          </a>
        </div>
      </div>
      <div className="footer-bottom border-t border-[#29303d] px-[5.65%] py-[30px_18px] flex justify-between gap-5 flex-wrap text-[16px] text-[#a6b1c2]">
        <span>© 2026 COLEUS HERBS PRIVATE LIMITED. All rights reserved.</span>
        <div className="footer-bottom-links flex gap-6 flex-wrap">
          <button onClick={() => onInfo('Contact Us')} className="linklike bg-transparent border-0 p-0 text-inherit font-inherit cursor-pointer hover:underline">Contact Us</button>
          <a href="mailto:info@coleusherbs.com?subject=B2B%20Enquiry" className="hover:underline">B2B Enquiry</a>
          <a href="mailto:info@coleusherbs.com?subject=Export%20Enquiry" className="hover:underline">Export Enquiry</a>
          <button onClick={() => onInfo('Privacy Policy')} className="linklike bg-transparent border-0 p-0 text-inherit font-inherit cursor-pointer hover:underline">Privacy Policy</button>
        </div>
      </div>
    </footer>
  )
}
