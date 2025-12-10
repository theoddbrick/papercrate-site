# Papercrate SEO Strategy & Implementation Plan

> **Objective:** Maximize organic visibility and exposure for papercrate.app in the fastest and most effective way.

---

## 📊 Current State Audit

### ✅ What's Already Implemented
| Element | Status | Notes |
|---------|--------|-------|
| Basic meta tags | ✅ Done | Title, description present |
| Open Graph tags | ✅ Done | og:title, og:description, og:image |
| Twitter Card tags | ✅ Done | summary_large_image card |
| Canonical URL | ✅ Done | Points to https://papercrate.app/ |
| Vercel Analytics | ✅ Done | Traffic tracking active |
| Vercel Speed Insights | ✅ Done | Core Web Vitals monitoring |
| Theme color | ✅ Done | #FEFCF8 |
| Favicon | ✅ Done | SVG format |

### ❌ Critical Gaps Identified
| Element | Status | Impact | Priority |
|---------|--------|--------|----------|
| robots.txt | ❌ Missing | Crawl directive missing | 🔴 High |
| sitemap.xml | ❌ Missing | Pages not submitted to Google | 🔴 High |
| Structured Data (JSON-LD) | ❌ Missing | No rich snippets in search | 🔴 High |
| og-image.png | ❌ Missing | Social shares show no image | 🔴 High |
| apple-touch-icon.png | ❌ Missing | iOS bookmark icon missing | 🟡 Medium |
| Page-specific meta tags | ❌ Missing | All pages share same meta | 🔴 High |
| Google Search Console | ❌ Not set up | No indexing control | 🔴 High |
| Pre-rendering/SSR | ❌ Not implemented | SPA crawling issues | 🟡 Medium |
| Alt text for images | ⚠️ Partial | Accessibility + SEO | 🟡 Medium |
| Internal linking | ⚠️ Minimal | Page authority distribution | 🟡 Medium |

---

## 🎯 Organic SEO Strategy

### Phase 1: Technical SEO Foundation (Week 1)
*Priority: Highest — These are blocking indexing*

#### 1.1 Create robots.txt
```txt
# robots.txt for papercrate.app
User-agent: *
Allow: /

# Sitemap location
Sitemap: https://papercrate.app/sitemap.xml
```

**Implementation:**
- Create `public/robots.txt`
- Vercel will serve it automatically at root

#### 1.2 Create sitemap.xml
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://papercrate.app/</loc>
    <lastmod>2025-06-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://papercrate.app/support</loc>
    <lastmod>2025-06-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://papercrate.app/privacy</loc>
    <lastmod>2025-06-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>
```

**Implementation:**
- Create `public/sitemap.xml`
- Update `lastmod` dates when content changes

#### 1.3 Create OG Image
**Specifications:**
- Dimensions: 1200 x 630 pixels
- Format: PNG or JPG
- Content: App logo, tagline, visual preview
- File: `public/og-image.png`

#### 1.4 Create Apple Touch Icon
**Specifications:**
- Dimensions: 180 x 180 pixels
- Format: PNG
- File: `public/apple-touch-icon.png`

#### 1.5 Set Up Google Search Console
**Steps:**
1. Go to https://search.google.com/search-console
2. Add property: `https://papercrate.app`
3. Verify via DNS TXT record (recommended for Vercel)
4. Submit sitemap: `https://papercrate.app/sitemap.xml`
5. Request indexing for main pages

**Vercel DNS Verification:**
```
Add TXT record to papercrate.app:
Name: @
Value: google-site-verification=XXXXXX (from GSC)
```

---

### Phase 2: Structured Data (Week 1-2)
*Priority: High — Enables rich search results*

#### 2.1 Organization Schema
Add to `index.html`:
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "papercrate",
  "url": "https://papercrate.app",
  "logo": "https://papercrate.app/logo.png",
  "description": "AI-powered document scanning app with on-device processing",
  "sameAs": [
    "https://www.linkedin.com/in/joseph-tsao/"
  ]
}
```

#### 2.2 SoftwareApplication Schema
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "papercrate",
  "operatingSystem": "iOS",
  "applicationCategory": "UtilitiesApplication",
  "description": "Scan, organize, and find your documents with on-device AI that keeps your data private.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "author": {
    "@type": "Person",
    "name": "Joseph Tsao",
    "url": "https://www.linkedin.com/in/joseph-tsao/"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "ratingCount": "1"
  }
}
```

#### 2.3 FAQPage Schema (for Support page)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What devices support papercrate?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Papercrate requires iOS 26.1 or later..."
      }
    }
  ]
}
```

**Implementation Options:**
1. **react-helmet-async** — Dynamic meta tags per page
2. **Inline script tags** — Add JSON-LD to index.html
3. **Vite plugin** — Generate at build time

---

### Phase 3: Page-Specific Meta Tags (Week 2)
*Priority: High — Each page needs unique meta*

#### Install react-helmet-async
```bash
npm install react-helmet-async
```

#### Wrap App with HelmetProvider
```jsx
import { HelmetProvider } from 'react-helmet-async';

function App() {
  return (
    <HelmetProvider>
      <Router>
        {/* ... */}
      </Router>
    </HelmetProvider>
  );
}
```

#### Add Helmet to Each Page

**Home.jsx:**
```jsx
import { Helmet } from 'react-helmet-async';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>papercrate - AI Document Scanner for iOS</title>
        <meta name="description" content="Scan, organize, and find documents with on-device AI. Privacy-first document management powered by Apple Intelligence." />
        <link rel="canonical" href="https://papercrate.app/" />
      </Helmet>
      {/* ... */}
    </>
  );
}
```

**Support.jsx:**
```jsx
<Helmet>
  <title>Support - papercrate</title>
  <meta name="description" content="Get help with papercrate. Find answers to frequently asked questions about scanning, AI features, and iCloud sync." />
  <link rel="canonical" href="https://papercrate.app/support" />
</Helmet>
```

**Privacy.jsx:**
```jsx
<Helmet>
  <title>Privacy Policy - papercrate</title>
  <meta name="description" content="papercrate privacy policy. Learn how we protect your data with on-device AI processing and secure iCloud storage." />
  <link rel="canonical" href="https://papercrate.app/privacy" />
</Helmet>
```

---

### Phase 4: Content & On-Page SEO (Week 2-3)
*Priority: Medium — Improves relevance signals*

#### 4.1 Keyword Strategy
**Primary Keywords:**
- document scanner app
- receipt scanner iOS
- AI document organizer
- on-device AI document app
- private document scanning

**Secondary Keywords:**
- scan receipts iPhone
- warranty receipt organizer
- document management app iOS
- Apple Intelligence document app
- offline document scanner

**Long-tail Keywords:**
- "how to organize paper receipts digitally"
- "best app to scan and store receipts"
- "document scanner with AI categorization"
- "private document scanning app no cloud"

#### 4.2 Content Enhancements
- [ ] Add H1 tag to each page (currently missing explicit H1)
- [ ] Ensure proper heading hierarchy (H1 → H2 → H3)
- [ ] Add alt text to all images/icons
- [ ] Include keywords naturally in headings and body text
- [ ] Add internal links between pages

#### 4.3 Heading Structure Audit
```
Home Page:
  H1: "Capture. Organize. Find anything." ← Good
  H2: "Why another document app?" ← Good
  H2: [Creator Story] ← Missing explicit H2
  H2: "Three ways to capture" ← Good
  ...

Support Page:
  H1: "Support" ← Good
  H2: "Frequently Asked Questions" ← Good
  
Privacy Page:
  H1: "Privacy Policy" ← Good
```

---

### Phase 5: Technical Performance (Week 3)
*Priority: Medium — Core Web Vitals affect ranking*

#### 5.1 Core Web Vitals Targets
| Metric | Target | Current | Action |
|--------|--------|---------|--------|
| LCP (Largest Contentful Paint) | < 2.5s | TBD | Monitor via Speed Insights |
| INP (Interaction to Next Paint) | < 200ms | TBD | Monitor via Speed Insights |
| CLS (Cumulative Layout Shift) | < 0.1 | TBD | Ensure image dimensions set |

#### 5.2 Image Optimization
- [ ] Add explicit width/height to all images
- [ ] Use WebP format where possible
- [ ] Implement lazy loading for below-fold images
- [ ] Optimize hero image size

#### 5.3 Font Loading
- [ ] Preload critical fonts
- [ ] Use `font-display: swap`

---

### Phase 6: Pre-rendering for SPA (Week 3-4)
*Priority: Medium — Improves crawlability*

#### Option A: Vercel Pre-rendering (Recommended)
Update `vercel.json`:
```json
{
  "prerender": {
    "expiration": 86400,
    "bypass": []
  }
}
```

#### Option B: vite-plugin-prerender
```bash
npm install vite-plugin-prerender
```

```js
// vite.config.js
import prerender from 'vite-plugin-prerender';

export default defineConfig({
  plugins: [
    react(),
    prerender({
      routes: ['/', '/support', '/privacy'],
    }),
  ],
});
```

#### Option C: React Snap (Post-build)
```bash
npm install react-snap
```

---

## 🚀 Non-Organic Strategies (Future Phase)

### Paid Acquisition
1. **Apple Search Ads** — Target app-related keywords in App Store
2. **Google Ads** — Target "document scanner app" keywords
3. **Social Ads** — Target productivity/organization audiences

### Content Marketing
1. **Blog** — Add `/blog` with SEO-optimized articles:
   - "How to organize paper receipts digitally"
   - "Best practices for document scanning"
   - "Why on-device AI matters for privacy"
2. **Guest Posts** — Productivity and Apple-focused publications
3. **Product Hunt** — Launch for visibility

### Link Building
1. **App directories** — Submit to app review sites
2. **Tech blogs** — Pitch for reviews
3. **Social proof** — Encourage TestFlight users to share

### Social Media
1. **Twitter/X** — Share updates, tips
2. **LinkedIn** — Joseph's network
3. **Reddit** — r/apple, r/productivity, r/iOS

---

## 📋 Implementation Checklist

### Week 1 (Foundation)
- [ ] Create `public/robots.txt`
- [ ] Create `public/sitemap.xml`
- [ ] Create `public/og-image.png` (1200x630)
- [ ] Create `public/apple-touch-icon.png` (180x180)
- [ ] Set up Google Search Console
- [ ] Verify domain ownership
- [ ] Submit sitemap to GSC

### Week 2 (Structured Data + Meta)
- [ ] Install react-helmet-async
- [ ] Add page-specific meta tags
- [ ] Add Organization JSON-LD
- [ ] Add SoftwareApplication JSON-LD
- [ ] Add FAQPage JSON-LD to Support page
- [ ] Test with Google Rich Results Test

### Week 3 (Performance + Content)
- [ ] Audit Core Web Vitals
- [ ] Optimize images
- [ ] Review heading hierarchy
- [ ] Add alt text to all images
- [ ] Add internal links
- [ ] Request indexing in GSC

### Week 4 (Pre-rendering + Monitoring)
- [ ] Implement pre-rendering solution
- [ ] Set up GSC alerts
- [ ] Monitor search performance
- [ ] Iterate based on data

---

## 🔗 Official Resources

### Google Documentation
- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Google Search Central](https://developers.google.com/search)
- [Structured Data Guidelines](https://developers.google.com/search/docs/appearance/structured-data)
- [Mobile-First Indexing](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing)
- [Core Web Vitals](https://web.dev/vitals/)

### Schema.org
- [SoftwareApplication](https://schema.org/SoftwareApplication)
- [Organization](https://schema.org/Organization)
- [FAQPage](https://schema.org/FAQPage)

### Vercel Documentation
- [Vercel SEO](https://vercel.com/docs/concepts/solutions/seo)
- [Vercel Analytics](https://vercel.com/docs/analytics)
- [Vercel Speed Insights](https://vercel.com/docs/speed-insights)

### Testing Tools
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [Schema Markup Validator](https://validator.schema.org/)
- [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)

---

## 📈 Success Metrics

### Short-term (1-4 weeks)
- [ ] All pages indexed in Google
- [ ] Sitemap showing in GSC
- [ ] No crawl errors in GSC
- [ ] Core Web Vitals passing

### Medium-term (1-3 months)
- [ ] Ranking for brand name "papercrate"
- [ ] Appearing for long-tail keywords
- [ ] Organic traffic growth week-over-week
- [ ] Rich snippets appearing in search

### Long-term (3-6 months)
- [ ] Top 10 for primary keywords
- [ ] Consistent organic traffic growth
- [ ] Backlinks from quality sources
- [ ] Featured snippets for FAQ content

---

*Document created: December 2025*
*Last updated: December 2025*

