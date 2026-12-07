# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
People who look up the owner (a software developer) by name or link: most importantly **prospective freelance clients** deciding whether to hire him for a project; also **hiring managers / employers** evaluating him as a candidate; occasionally friends and peers. They arrive cold, often from a shared link, on desktop or phone, and give the page a short window to answer "who is this, what has he built, can I trust him with my project, how do I reach him?"

## Product Purpose
A personal portfolio that turns a visit into contact. Success: a freelance client leaves convinced of craft and reliability and sends an email; an employer finds experience, stack and proof quickly.

## Positioning
The site is itself the proof of craft: a developer who can ship a premium, 3D/animated, fast, accessible site demonstrates the quality he sells. Breadth across web apps/SaaS, marketing sites, mobile apps and backend/API work, delivered by one person end to end.

## Operating Context
- Freelance services offered: web applications / SaaS, corporate sites & landing pages, mobile apps, backend / API / integrations.
- Contact path: **email + social links only** (mailto, LinkedIn, GitHub). No form, no booking tool.
- Bilingual: Turkish at `/`, English at `/en`; both must stay.

## Capabilities and Constraints
- Next.js App Router (v16) + React 19, deployed on Vercel (Cloudflare/OpenNext build also present). Strict CSP in `vercel.json` (`script-src 'self'`, `font-src 'self'`): fonts and libraries must be self-hosted/bundled, no third-party CDNs at runtime.
- Must stay fast and accessible on mid-range phones; 3D must degrade gracefully and respect reduced motion.
- Existing SEO plumbing (sitemap, robots, structured data, hreflang) must be preserved.

## Evidence on Hand
- Real content will be supplied later by the owner. **The redesign uses mock content**, kept in one swappable data layer and labeled as placeholder. Do not fabricate client names, testimonials, metrics or employers as if real.
- Existing assets: `public/logo.png`, `public/favicon.png`, `public/og.jpg`, social icons.

## Product Principles
1. The site demonstrates the craft it sells — every interaction is evidence.
2. Freelance client first, employer never stranded: services and case studies lead, experience/stack/CV are one step away.
3. Contact is never more than one gesture away.
4. Spectacle serves clarity: 3D and motion frame the work, never hide it or slow it.

## Accessibility & Inclusion
WCAG 2.2 AA; full keyboard navigation; `prefers-reduced-motion` gets a calm, static rendition; content readable without WebGL.
