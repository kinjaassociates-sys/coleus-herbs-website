# COLAX HUB PRIVATE LIMITED - Website

A premium, production-ready website for COLAX HUB PRIVATE LIMITED — a leading supplier of premium herbal products, Ayurvedic ingredients, and natural wellness solutions.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons

## 📦 Features

### Pages Included
- **Home** - Hero banner, featured products, CTA sections
- **About Us** - Company introduction, vision, mission, values
- **Our Products** - Complete product catalog with filtering
- **Product Details** - Individual product pages with benefits, applications, packaging
- **Our Quality** - Quality commitment and process
- **Why Choose Us** - 8 reasons to partner with us
- **Manufacturing** - Processing capabilities overview
- **B2B & Wholesale Enquiry** - Professional enquiry form
- **Export & International Business** - Export services and enquiry
- **Contact Us** - Contact form and company details
- **Blog / Herbal Knowledge** - Article listing
- **Privacy Policy**
- **Terms & Conditions**
- **Shipping & Delivery Policy**
- **Return & Refund Policy**

### Design Features
- Mobile-first responsive design
- Premium nature-inspired color palette (green, beige, earthy tones)
- Smooth animations and transitions
- WhatsApp floating button
- Professional navigation with mobile hamburger menu
- Custom 404 page
- SEO-optimized with meta tags

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation Steps

1. **Clone or download the project**
```bash
cd colax-hub-website
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

   Copy the example environment file:
   ```bash
   copy .env.local.example .env.local
   ```

   Update the values in `.env.local`:
   - `NEXT_PUBLIC_SITE_URL` - Your domain (e.g., https://www.coleusherbs.com)
   - `NEXT_PUBLIC_EMAIL` - Your business email
   - `NEXT_PUBLIC_PHONE` - Your business phone
   - `NEXT_PUBLIC_WHATSAPP` - Your WhatsApp number (without + sign)

4. **Run development server**
```bash
npm run dev
```

5. **Open in browser**
```
http://localhost:3000
```

## 🎨 Customization Guide

### 1. Update Company Information

Edit `src/lib/company.ts` to update:
- Company name, tagline, email, phone
- Address details
- Business hours
- Social media links
- Navigation links

### 2. Update Products

Edit `src/lib/products.ts` to:
- Modify product descriptions
- Update benefits and applications
- Change packaging sizes
- Add new products

### 3. Change Colors

Edit `tailwind.config.js` to customize the color palette.

### 4. Update Images

Replace placeholder images in the `public/images/` folder with actual product images.

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Configure environment variables in Vercel dashboard
5. Deploy!

### Deploy to Other Platforms

The project can be deployed to:
- Vercel (recommended)
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Any Node.js hosting

### Connect Custom Domain

After deployment:
1. Purchase a domain from any registrar
2. In Vercel/Netlify dashboard, add your custom domain
3. Update DNS records as instructed
4. SSL certificate is automatically provisioned

## 📁 Project Structure

```
colax-hub-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with SEO metadata
│   │   ├── page.tsx            # Homepage
│   │   ├── about/page.tsx      # About Us
│   │   ├── products/           # Products pages
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── quality/page.tsx
│   │   ├── why-us/page.tsx
│   │   ├── manufacturing/page.tsx
│   │   ├── b2b-enquiry/page.tsx
│   │   ├── export/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── blog/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── shipping/page.tsx
│   │   ├── returns/page.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── not-found.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                 # Reusable UI components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── WhatsAppFloat.tsx
│   │   │   └── Section.tsx
│   │   ├── sections/           # Page section components
│   │   │   ├── Hero.tsx
│   │   │   ├── FeaturedProducts.tsx
│   │   │   ├── WhyChooseUs.tsx
│   │   │   └── CTASection.tsx
│   │   └── forms/
│   │       └── EnquiryForm.tsx
│   └── lib/
│       ├── company.ts          # Company configuration
│       └── products.ts         # Product data and utilities
├── public/
│   ├── images/                 # Static images
│   ├── icons/                  # Favicon and app icons
│   ├── robots.txt
│   └── manifest.json
├── package.json
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── README.md
```

## 🔧 Form Handling

The enquiry forms currently use a mock submission. To make them functional:

1. Set up a form handling service (e.g., Formspree, Netlify Forms, or a custom API)
2. Update the `handleSubmit` function in `src/components/forms/EnquiryForm.tsx`
3. Add form validation as needed

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## ⚡ Performance

- Image optimization with Next.js Image component
- Font optimization with Google Fonts
- CSS minification via Tailwind CSS
- JavaScript code splitting
- Static generation for fast page loads

## 📝 SEO Features

- Custom meta titles and descriptions for all pages
- Open Graph metadata for social sharing
- Sitemap.xml auto-generated
- Robots.txt configured
- Semantic HTML structure
- Optimized heading hierarchy

## 🔒 Security

- HTTPS-ready configuration
- XSS protection via React's built-in escaping
- Environment variables for sensitive data
- No hardcoded credentials

## 📞 Support

For questions or support, contact us at:
- Email: info@coleusherbs.com
- Phone: +91 92522 67607
- WhatsApp: +91 92522 67607

## 📄 License

This project is proprietary to COLAX HUB PRIVATE LIMITED.

---

Built with ❤️ using Next.js and Tailwind CSS
