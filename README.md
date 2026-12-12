# Borshon Roy · Developer Portfolio

Personal portfolio of **Borshon Roy**, a MERN Stack Developer from Dinajpur, Bangladesh.

The site is built like a small desktop: the home screen is a desktop with a welcome window and folders, and every folder opens a page. Inner pages keep a menu bar on top and a dock at the bottom.

**Live site:** [https://YOUR-SITE.vercel.app](https://borshon-roy.vercel.app/)

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Desktop home with a draggable welcome window and five folders |
| `/about` | Introduction, principles and education |
| `/skills` | Technologies grouped by category, with brand logos |
| `/projects` | Projects with tech stack, live links and repositories |
| `/projects/[id]` | One page per project: overview, highlights, tech stack grouped by category |
| `/studio` | How I work, and what I do beyond the code |
| `/contact` | Contact form sent through Resend, plus email, GitHub and LinkedIn |

## Features

- Desktop-style home with a draggable window, clock and folders that grow into the page
- Neon Glyphs background on the home screen and a Letter Glitch background on inner pages (WebGL)
- Liquid glass blur transition between pages
- Dark and light theme saved in the browser, no flash on load
- Contact form with client and server validation, a honeypot field, a rate limit and a server-side Resend route
- Reduced-motion support and keyboard-friendly navigation

## Tech stack

Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Lenis, Lucide, Simple Icons, Resend. Backgrounds and Glass Icons come from [React Bits](https://reactbits.dev). Deployed on Vercel.

## Project structure

```
src/
  app/          routes, layout, API route (app/api/contact)
  components/   common, home, layout, projects, reactbits
  data/         profile, projects, skills, studio
  lib/          utilities, validation, rate limit, tech icons, page labels
  sections/     about, skills, projects, studio, contact
  types/
```

## Getting started

Requires Node.js 18.18 or newer.

```bash
git clone https://github.com/borshon07/YOUR-REPO.git
cd YOUR-REPO
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key (server only). Create one at https://resend.com/api-keys |
| `CONTACT_TO_EMAIL` | Where contact messages are delivered |
| `CONTACT_FROM_EMAIL` | Sender address. Use `onboarding@resend.dev` until your own domain is verified in Resend |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for metadata and the share image |

Never commit `.env.local`.

## Scripts

```bash
npm run dev         # development server
npm run build       # production build
npm run start       # run the production build
npm run lint        # ESLint
npm run typecheck   # TypeScript check
```

## Deploy on Vercel

1. Push the repository to GitHub.
2. In Vercel choose **Add New → Project** and import it.
3. Add the four environment variables above.
4. Deploy. Update `NEXT_PUBLIC_SITE_URL` to the final URL and redeploy.

## Editing the content

- Projects, tech stack and highlights: `src/data/projects.ts`
- Skills: `src/data/skills.ts`
- Studio page text: `src/data/studio.ts`
- Personal details and links: `src/data/profile.ts`

Screenshots go in `public/images/projects/`.

## Credits

Neon Glyphs, Letter Glitch and Glass Icons are components from [React Bits](https://reactbits.dev) by David Haz. Brand icons come from [Simple Icons](https://simpleicons.org).

## Contact

- Email: borshonroy73@gmail.com
- GitHub: https://github.com/borshon07
- LinkedIn: https://linkedin.com/in/borshon-roy09/
