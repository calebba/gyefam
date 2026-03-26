# Gyefam Website Specification

Goal
- Build a clean, modern Next.js website for GYEFAM that showcases services, mission, and how to join.

Tech stack
- Next.js (pages router)
- Tailwind CSS for styling

Content
- Use content from `brief/about.md` for About page
- Use `brief/logo.jpg` as site logo (copy to `web/public/logo.jpg`).
 - Use `brief/logo.jpg` as site logo (copy to `public/logo.jpg`).

Pages
- `/` Home: hero, services, CTA
- `/about` About: full brief content
- Contact via mailto links and planned contact form (future)

Design
- Color tokens: primary greens and gold accent (see `web/tailwind.config.js`)
- Responsive, accessible components: Header, Footer, Hero

Developer notes
- From repo root: `cd web && npm install && npm run dev`
- Copy `brief/logo.jpg` into `web/public/logo.jpg`

Developer notes (root)
- From repo root: `npm install` then `npm run copy-logo` then `npm run dev`
- Copy `brief/logo.jpg` into `public/logo.jpg` or run `npm run copy-logo`.
