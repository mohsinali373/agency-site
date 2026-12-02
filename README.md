<div align="center">

<img src="docs/banner.svg" alt="agency-site — Multi-page digital marketing and web agency website template" width="100%">

<h3>A fast, SEO-ready multi-page website template for digital marketing, SEO, paid media, and web design agencies.</h3>

<p>
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-Static%20SSR-fe3c00?style=for-the-badge&logo=html5&logoColor=white&labelColor=0a0e27">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-Responsive%20Grid-fe3c00?style=for-the-badge&logo=css3&logoColor=white&labelColor=0a0e27">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-Vanilla%20%2B%20GSAP-fe3c00?style=for-the-badge&logo=javascript&logoColor=white&labelColor=0a0e27">
  <img alt="WebP Assets" src="https://img.shields.io/badge/Images-100%25%20WebP-fe3c00?style=for-the-badge&labelColor=0a0e27">
</p>
<p>
  <img alt="Pages" src="https://img.shields.io/badge/Pages-17%20Indexable%20%2B%20404-0a0e27?style=flat-square">
  <img alt="Schema.org" src="https://img.shields.io/badge/Schema.org-JSON--LD%20%40graph-fe3c00?style=flat-square">
  <img alt="Motion" src="https://img.shields.io/badge/Motion-GSAP%203%20%2B%20Lenis-2b3467?style=flat-square">
  <img alt="Deploy" src="https://img.shields.io/badge/Deploy-Vercel%20%7C%20Static%20Host-16a34a?style=flat-square">
  <img alt="License" src="https://img.shields.io/github/license/mohsinali373/agency-site?style=flat-square&color=fe3c00">
  <img alt="Last commit" src="https://img.shields.io/github/last-commit/mohsinali373/agency-site?style=flat-square&color=0a0e27">
</p>

<sub>Created by <b>Mohsin Ali</b></sub>

</div>

---

## Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Pages Included](#pages-included)
- [SEO & Performance Highlights](#seo--performance-highlights)
- [Quick Start](#quick-start)
- [Configuration](#configuration)
- [Project Layout](#project-layout)
- [License](#license)

---

## Overview

**agency-site** is a zero-build, production-structured multi-page static website designed for full-stack digital marketing and web engineering agencies. Every page ships as clean server-readable HTML with no runtime framework overhead, paired with GSAP + Lenis scroll choreography, an interactive 3D dotted-canvas globe, and centralised contact/link configuration.

- **Zero build step** — pure HTML5, modular CSS, and deferred vanilla JS ready for any static host or Vercel.
- **Full-funnel agency architecture** — dedicated landing pages for SEO, Google Ads, Meta Ads, Web Development, Graphic Design, Social Media Marketing, Regional Hubs, and Blog guides.
- **SEO & Core Web Vitals engineered** — JSON-LD `@graph` structured data, 100% WebP media with explicit `width`/`height`, clean `robots.txt` AI crawler rules, XML `sitemap.xml`, and a branded `404.html`.
- **Single-file contact control** — update phone, WhatsApp target, email, service area, and canonical domain once in `assets/js/site-config.js` alongside static HTML fallbacks.

---

## Screenshots

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/home-desktop.png" alt="Agency Site desktop hero and audit form">
      <p align="center"><sub>Homepage Hero — Value proposition &amp; instant audit form</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/services-overview.png" alt="Dark theme service stack cards">
      <p align="center"><sub>Capabilities Stack — Dark-mode interactive service cards</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/seo-architecture.png" alt="Technical SEO and JSON-LD schema architecture">
      <p align="center"><sub>SEO &amp; Content Architecture — JSON-LD, WebP &amp; playbooks</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/mobile-and-globe.png" alt="Mobile responsive layout and interactive 3D globe">
      <p align="center"><sub>Mobile Sticky Bar &amp; Interactive 3D Market Globe</sub></p>
    </td>
  </tr>
</table>

---

## Pages Included

| Route | Purpose | Schema Types |
|---|---|---|
| `/` | Main agency landing page, service stack, process, team & blog | `ProfessionalService`, `Organization`, `WebSite`, `SiteNavigationElement` |
| `/search-engine-optimization/` | Technical SEO, local map pack & AI search (GEO) service page | `ProfessionalService`, `Service`, `BreadcrumbList`, `FAQPage` |
| `/google-ads/` | Search, Shopping, Display & Performance Max landing page | `ProfessionalService`, `Service`, `BreadcrumbList` |
| `/digital-marketing/` | Meta Ads, Instagram Reels & Click-to-WhatsApp funnels | `ProfessionalService`, `Service`, `BreadcrumbList`, `FAQPage` |
| `/web-design-and-development/` | WordPress, Shopify & custom Next.js web engineering | `ProfessionalService`, `Service`, `BreadcrumbList`, `FAQPage` |
| `/graphic-design/` | Brand identity, packaging & paid-social creative systems | `ProfessionalService`, `Service`, `BreadcrumbList`, `FAQPage` |
| `/social-media-marketing/` | Multi-platform content calendars, Reels, TikTok & LinkedIn | `ProfessionalService`, `Service`, `BreadcrumbList`, `FAQPage` |
| `/areas/` | Interactive 3D globe & regional coverage hub | `ProfessionalService`, `WebPage`, `BreadcrumbList` |
| `/blog/` + 3 guides | Long-form SEO, CRO & Meta Ads playbooks with `Person` authorship | `Blog` / `Article`, `Person`, `BreadcrumbList` |
| `/about-us/` & `/contact-us/` | Agency story, leadership roster & audit request channels | `AboutPage` / `ContactPage`, `BreadcrumbList` |
| `/privacy-policy/`, `/terms-conditions/`, `/refund-policy/`, `/404.html` | Legal compliance pages & branded HTTP 404 fallback | `WebPage`, `BreadcrumbList` |

---

## SEO & Performance Highlights

- **Structured Data**: Valid JSON-LD `@graph` blocks across all 17 canonical pages with `BreadcrumbList` and `Person` blog authorship.
- **Asset Hygiene**: 100% WebP page imagery (`< 180 KB` max asset size) with explicit `width` and `height` attributes to prevent Cumulative Layout Shift (CLS).
- **Raw HTML Crawlability**: Static SSR content and fallback `href` links on all CTAs so search bots and non-JS agents can traverse every link cleanly.
- **Crawler & Security Config**: Explicit search vs. AI-training rules in `robots.txt`, clean `sitemap.xml`, and `vercel.json` CSP/security headers + `301` redirect support.

---

## Quick Start

Serve the repository locally with any static server:

```bash
# Python 3
python -m http.server 8080

# or Node.js
npx serve .
```

Then open `http://localhost:8080/` in your browser.

---

## Configuration

Before deploying to your own domain, replace the placeholder contact and domain settings:

1. **Runtime config** — Edit [`assets/js/site-config.js`](assets/js/site-config.js):
   ```js
   window.SITE_CONFIG = {
     phoneRaw: "0000000000",
     phoneDisplay: "+00 000 000 0000",
     email: "hello@agency-site.example",
     address: "Serving businesses across Malaysia",
     siteUrl: "https://agency-site.example"
   };
   ```
2. **Static HTML & metadata** — Replace placeholder `agency-site.example`, `Apex Digital`, `+00 000 000 0000`, and `hello@agency-site.example` across HTML `canonical`, `og:url`, JSON-LD, `robots.txt`, and `sitemap.xml`.
3. **Branding assets** — Swap `assets/img/logo-header.webp`, `assets/img/logo-footer.webp`, `assets/img/mark-72.webp`, and `assets/img/og-image.jpg` with your own brand files.

---

## Project Layout

```text
agency-site/
├── index.html                        # Main landing page
├── 404.html                          # Branded not-found fallback
├── robots.txt                        # Crawler & AI-bot policy
├── sitemap.xml                       # Canonical URL sitemap
├── vercel.json                       # Security headers, trailingSlash & redirects
├── assets/
│   ├── css/                          # Modular stylesheets (style, inner, gd3, smm3, wd3)
│   ├── img/                          # Optimized WebP images & OG card
│   ├── js/                           # site-config.js, main.js, land.js (globe coordinates)
│   └── vendor/                       # Bundled GSAP 3.13, ScrollTrigger, SplitText & Lenis
├── about-us/                         # Agency profile & leadership
├── areas/                            # Regional hubs & 3D globe
├── blog/                             # Blog index + 3 long-form guides
├── contact-us/                       # Contact & audit intake
├── search-engine-optimization/       # Service pages
├── google-ads/
├── digital-marketing/
├── web-design-and-development/
├── graphic-design/
├── social-media-marketing/
└── docs/                             # README banner & preview screenshots
```

---

## License

MIT License — see [LICENSE](LICENSE) for details.
