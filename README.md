# Jai Kishore — Portfolio

A world-class, recruiter-focused portfolio built with Next.js 15, React 19, Tailwind CSS, Framer Motion, and shadcn/ui.

Live design inspired by the premium Lovable aesthetic — dark theme, glassmorphism, red gradient accents, smooth scroll-triggered animations.

## 🌐 Live Website

>  🔗 https://growth-portfolio-one.vercel.app/
> 

---

## Tech Stack

- **Next.js 15** (App Router)
- **React 18**
- **Tailwind CSS 3.4** + shadcn/ui + Radix
- **Framer Motion 11**
- **Lucide React** icons
- JSON-driven content (no CMS needed)

## Getting Started

```bash
# 1. Install dependencies (use yarn — it's what the lockfile is built for)
yarn install

# 2. Copy env
cp .env.example .env.local
# edit .env.local if needed

# 3. Dev server
yarn dev
# → http://localhost:3000

# 4. Production build
yarn build
yarn start
```

## Folder Structure

```
app/
  layout.js                       # Root layout, metadata, JSON-LD schema
  page.js                         # Landing page (Hero, About, Experience, Projects, Skills, Contact, Footer)
  globals.css                     # Tailwind + design tokens
  not-found.js                    # Custom 404
  case-studies/[slug]/
    page.js                       # Server component (metadata + params)
    CaseStudyClient.js            # Client component (animations)
data/
  profile.json                    # Name, tagline, education, contact, certifications
  experience.json                 # Internships + leadership
  projects.json                   # Projects + full case-study payload
  skills.json                     # Skills grouped by category
public/
  Jai_Kishore_Resume.docx         # Downloadable resume
components/ui/                    # shadcn primitives
lib/, hooks/                      # Utilities (from shadcn template)
```

## Editing Content

Everything is JSON-driven. To update:

- **Personal info & availability** → `data/profile.json`
- **Work history & leadership** → `data/experience.json`
- **Projects + case studies** → `data/projects.json`
- **Skills** → `data/skills.json`

No React changes needed — refresh the page and the UI updates.

## Deployment

### Vercel (recommended)

```bash
# From project root
vercel
```

Vercel auto-detects Next.js. No config needed. Add these env vars in Vercel dashboard if you use them:

- `NEXT_PUBLIC_BASE_URL` — your production domain (e.g. `https://jaikishore.dev`)

### Other

Works on Netlify, Cloudflare Pages, Railway, or any Node host. Standard `next build` / `next start`.

## Design Tokens

| Token | Value |
|-------|-------|
| Background | `#080808` |
| Surface | `#111111` |
| Cards | `#171717` |
| Primary text | `#FFFFFF` |
| Secondary text | `#A6A6A6` |
| Accent | `#FF4D5A` |
| Gradient | `#7A1C1C → #080808` |
| Border | `rgba(255,255,255,0.08)` |

All tokens live in `app/globals.css` (CSS variables) + used via Tailwind classes.

## Features

- ✅ Fully responsive (mobile / tablet / desktop)
- ✅ Sticky glass navbar with active-section highlighting
- ✅ Scroll-progress bar
- ✅ Framer Motion animations on every section
- ✅ Dedicated case study pages with KPI framework, PRD, user stories
- ✅ JSON-LD Person schema (SEO)
- ✅ OpenGraph + Twitter Card metadata
- ✅ Downloadable resume
- ✅ Skip-to-content link (a11y)
- ✅ Custom 404

## Deferred / TODO (Phase 2 continuations)

- [ ] Working contact form (API route → MongoDB / Resend)
- [ ] `sitemap.xml` + `robots.txt` files
- [ ] Individual `/projects/[slug]` pages
- [ ] Resume PDF conversion (currently `.docx`)
- [ ] Vercel Analytics
- [ ] ⌘K command palette
- [ ] Dark / light theme toggle
- [ ] TypeScript migration

## License

Personal portfolio — © 2025 Jai Kishore D.
