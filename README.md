# ✦ Aurum Bites — Jekyll Website

> *Where speed meets sophistication.*

A fully converted luxury fast food brand website built with **Jekyll 4**, using Liquid templating, YAML data files, collections, and a modular `_includes` / `_layouts` architecture.

---

## 📁 Project Structure

```
aurum-jekyll/
│
├── _config.yml                 ← Site config, brand info, social links
├── Gemfile                     ← Ruby dependencies
├── index.md                    ← Home page
│
├── _layouts/
│   ├── default.html            ← Base layout (nav + footer wrapper)
│   ├── post.html               ← Blog post layout
│   └── menu-item.html          ← Individual menu item layout
│
├── _includes/
│   ├── nav.html                ← Sticky navbar (active link aware)
│   ├── footer.html             ← Footer with dynamic site data
│   ├── newsletter.html         ← Newsletter subscription section
│   ├── food-card.html          ← Reusable food card component
│   └── page-header.html        ← Reusable cinematic page header
│
├── _pages/                     ← All site pages (output as /page-name/)
│   ├── about.md                ← Our Story + Timeline + Team
│   ├── menu.md                 ← Full Menu with filter bar
│   ├── signature.md            ← Signature Collection
│   ├── offers.md               ← Exclusive Deals + Countdown
│   ├── gallery.md              ← Masonry Gallery + Lightbox
│   ├── stories.md              ← Blog/Stories index
│   ├── testimonials.md         ← Reviews + Rating bars
│   └── contact.md              ← Contact form + Google Maps
│
├── _posts/                     ← Blog articles (Jekyll standard)
│   ├── 2025-04-14-wagyu-journey.md
│   ├── 2025-03-28-truffle-obsession.md
│   └── 2025-02-22-pizza-dough.md
│
├── _menu_items/                ← Menu item collection (full detail pages)
│   ├── royal-stack.md
│   ├── inferno-margherita.md
│   └── truffle-gold-fries.md
│
├── _data/                      ← Structured YAML data files
│   ├── testimonials.yml        ← All review data
│   ├── gallery.yml             ← Gallery image data
│   ├── team.yml                ← Team member data
│   ├── milestones.yml          ← Brand timeline data
│   └── signature.yml           ← Signature collection data
│
└── assets/
    ├── css/
    │   └── main.scss           ← Full design system (Jekyll SCSS)
    └── js/
        └── main.js             ← All JS (no cart, lightbox, filter, etc.)
```

---

## 🚀 Getting Started

### Prerequisites
- Ruby 3.0+
- Bundler (`gem install bundler`)

### Install & Run

```bash
# 1. Clone / unzip the project
cd aurum-jekyll

# 2. Install dependencies
bundle install

# 3. Run the dev server
bundle exec jekyll serve

# 4. Visit
open http://localhost:4000
```

### Build for Production

```bash
bundle exec jekyll build
# Output is in the _site/ folder — deploy this
```

---

## 🌐 Deployment Options

| Platform | How |
|---|---|
| **GitHub Pages** | Push to `gh-pages` branch, enable in repo settings |
| **Netlify** | Connect repo → Build command: `jekyll build` → Publish dir: `_site` |
| **Vercel** | Framework: Other → Build: `bundle exec jekyll build` → Output: `_site` |
| **Cloudflare Pages** | Build command: `jekyll build` → Output: `_site` |

---

## 🎨 Design System

All CSS custom properties defined in `assets/css/main.scss`:

| Token | Value | Usage |
|---|---|---|
| `--gold` | `#C9A84C` | Primary accent |
| `--gold-light` | `#E4C76B` | Hover states |
| `--black` | `#0A0A0A` | Background |
| `--charcoal` | `#242424` | Card backgrounds |
| `--brown-deep` | `#3D1F0C` | Section backgrounds |
| `--font-display` | Playfair Display | Headings |
| `--font-body` | Poppins | Body text |
| `--font-accent` | Montserrat | Labels, buttons |

---

## 📝 Adding Content

### Add a Blog Post

Create a file in `_posts/` with the naming format `YYYY-MM-DD-title.md`:

```markdown
---
layout: post
title: "Your Post Title"
date: 2025-05-01
category: "Ingredients"
author: "Chef Arjun Malhotra"
author_avatar: "/assets/images/arjun.jpg"
image: "/assets/images/post-hero.jpg"
featured: false
tags: [sourcing, ingredients]
excerpt: "Short excerpt shown on the blog listing page."
---

Your post content in Markdown here...
```

### Add a Menu Item

Create a file in `_menu_items/` (e.g., `_menu_items/your-item.md`):

```markdown
---
title: "Item Name"
category: "Premium Burger"
filter_category: "burger"
price: "699"
rating: 4.8
reviews: 120
badge: "New"
featured: false
image: "/assets/images/item.jpg"
ingredients:
  - "Ingredient 1"
  - "Ingredient 2"
allergens:
  - "Gluten"
nutrition:
  calories: "550 kcal"
  protein: "30g"
  fat: "22g"
  carbs: "55g"
description: "Short description shown on the menu grid."
---

Long description displayed on the item detail page.
```

### Add a Testimonial

In `_data/testimonials.yml`, add:

```yaml
- name: "Guest Name"
  role: "Their Role"
  avatar: "https://..."
  rating: 5
  quote: "Their review text here."
  date: "April 2025"
  platform: "Google"
```

### Add a Gallery Image

In `_data/gallery.yml`, add:

```yaml
- image: "https://images.unsplash.com/..."
  caption: "Image Caption"
  tag: "food"   # food | interior | kitchen | events
```

---

## ⚙️ Key Features

| Feature | Implementation |
|---|---|
| Dynamic nav active states | Liquid `if page.url contains` |
| Scroll reveal animations | IntersectionObserver API |
| Menu category filter | Vanilla JS data-attribute filter |
| Gallery lightbox | Dynamically injected JS lightbox |
| Countdown timers | JS `setInterval` with `data-countdown` |
| Contact form validation | JS field validation |
| Rating bar animation | IntersectionObserver + CSS width transition |
| Parallax hero | `window.scroll` + CSS transform |
| Sticky glass navbar | `window.scroll` + CSS class toggle |
| Data-driven content | `_data/*.yml` → Liquid `{% for %}` loops |
| Reusable components | `{% include food-card.html param=value %}` |
| Automatic sitemap | `jekyll-sitemap` plugin |
| SEO tags | `jekyll-seo-tag` plugin |
| RSS feed | `jekyll-feed` plugin |

---

## 🔧 Customisation

### Change Brand Info
Edit `_config.yml` — the `brand:` block. All pages pull from `{{ site.brand.* }}`.

### Change Colours
Edit the CSS custom properties in `assets/css/main.scss` `:root` block.

### Change WhatsApp Number
In `_config.yml`, update `brand.whatsapp`. Format: country code + number, no `+` or spaces (e.g. `919876543210`).

### Add Google Analytics
In `_layouts/default.html`, before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-XXXXXXXXXX');</script>
```

---

*Crafted with ✦ — Aurum Bites © {{ site.time | date: "%Y" }}*
