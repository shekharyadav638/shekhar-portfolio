# Shekhar Yadav — Portfolio

Personal site for Shekhar Yadav, Software Developer. The theme is called **Signal**: an engineered,
instrument-panel look in warm off-black and bone, with a single orange accent. The hero has a WebGL
field of waveform lines that ripple around the cursor and flatten as you scroll.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 ·
Motion (Framer Motion) · GSAP + ScrollTrigger · Lenis · Resend · Zod

---

## Run it locally

Requires **Node.js 20.9+**.

```bash
npm install
cp .env.example .env.local   # optional: only needed to actually send contact emails
npm run dev                  # http://localhost:3000
```

Other scripts:

| Command                | What it does                           |
| ---------------------- | -------------------------------------- |
| `npm run build`        | Production build (also type-checks)    |
| `npm start`            | Serve the production build             |
| `npm run lint`         | ESLint                                 |
| `npm run format`       | Prettier (also sorts Tailwind classes) |
| `npm run format:check` | Prettier, check only                   |
| `npm run typecheck`    | TypeScript only                        |

> Without `RESEND_API_KEY`, the contact form still works in `npm run dev`: messages are printed
> in the terminal instead of being emailed. In production it shows an error asking people to
> email you directly.

---

## Editing content: `src/data/`

All text on the site lives in typed data files. You never need to touch a component to update it.

| File            | What's in it                                                                                  |
| --------------- | --------------------------------------------------------------------------------------------- |
| `profile.ts`    | Name, title, email, location, socials, resume path, photo                                     |
| `about.ts`      | About heading, paragraphs, count-up stats                                                     |
| `experience.ts` | Roles. Each highlight is one timeline node. Wrap words in `**double asterisks**` to bold them |
| `projects.ts`   | Case studies. Each one becomes a card and a page at `/work/[slug]`                            |
| `skills.ts`     | Skill groups for the Stack section                                                            |
| `record.ts`     | Achievements, education, certifications (the section hides itself when empty)                 |
| `navigation.ts` | Section order and labels for the nav, footer and ⌘K palette                                   |

**Adding a project:** add an object to `projects` in `projects.ts` and pick a `slug` and a `seed`.
The seed is any number, and it generates the project's unique waveform cover. The sitemap, the
case-study page, its Open Graph image and the ⌘K entry are all created automatically. Filter
chips only appear for tags that at least one project uses.

## Swapping the resume and images

- **Resume:** replace `public/Shekhar_Yadav_Resume.pdf`. If you rename it, update `resume` in
  `src/data/profile.ts`.
- **Photo:** replace `public/images/portrait.jpg`. A portrait about 4:5, at least 1000px wide,
  works best. `next/image` handles resizing and modern formats.
- **Project screenshots:** add files under `public/images/work/` and set `image` on the project.
  Until a project has one, its cover is the generated waveform.
- **Favicon / share images:** `src/app/icon.svg`, `src/app/apple-icon.tsx`,
  `src/app/opengraph-image.tsx` (home) and `src/app/work/[slug]/opengraph-image.tsx` (per project).

## Theme and motion

- **Design tokens** live at the top of `src/app/globals.css`: colours for both themes, spacing,
  radius, shadows, the fluid type scale and easing curves. The JS mirror for animation code is
  `src/lib/motion.ts`.
- **Theme:** dark or light. On first visit it follows the system setting, and afterwards it
  remembers the visitor's choice. An inline boot script applies it before first paint, so there's
  no flash of the wrong theme.
- **Reduced motion:** when a visitor prefers reduced motion, smooth scrolling, pinning, parallax,
  the preloader and the reveal animations are all switched off, and content shows
  immediately.
- **Easter eggs:** ⌘K / Ctrl+K opens the command palette. ↑↑↓↓←→←→BA boosts the hero signal.

## Deploying to Vercel

1. Push the repo to GitHub, GitLab or Bitbucket, then import it at
   [vercel.com/new](https://vercel.com/new). The framework is detected automatically, so no
   settings are needed.
2. Add these environment variables (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` (optional): defaults to `https://www.shekhar.site` in `src/lib/site.ts`
   - `RESEND_API_KEY`: from [resend.com](https://resend.com)
   - `CONTACT_FROM`: an address on a domain you verified in Resend. Until you verify one,
     leave it unset; the default `onboarding@resend.dev` sender only delivers to your Resend
     account's email.
3. Deploy. The custom domain is configured in Vercel: `www.shekhar.site` serves the site and `shekhar.site` redirects to it.

## Project structure

```
src/
  app/                  routes, metadata, OG images, sitemap, robots, /api/contact
  components/
    chrome/             nav, footer, cursor, theme toggle, ⌘K palette, scroll progress
    sections/           hero (+ WebGL signal field), about, experience, work, stack, record, contact
    ui/                 Magnetic, Scramble, SplitWords, Counter, SignalCover, CopyEmail
    providers/          Lenis + ScrollTrigger sync, reveal-on-scroll observer, LazyMotion
  data/                 ← all editable content
  lib/                  motion tokens, contact schema, wave generator, helpers
  proxy.ts              returns a real 404 for unknown /work/* slugs
```
