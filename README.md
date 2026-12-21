# MHAKU.DEV — Portfolio

Personal portfolio of Mhaku Jose, student developer at STI Balagtas.
Built with Next.js, TypeScript, Tailwind CSS and Framer Motion in a neo-brutalist style.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit your content

Almost everything lives in `src/lib/data.ts`:

| What | Where in `data.ts` |
| --- | --- |
| Name, email, role, resume link, "open to work" badge | `profile` |
| GitHub / LinkedIn / Facebook / Instagram | `socialLinks` (empty `""` links are hidden) |
| Projects | `projects` (empty `github` / `liveDemo` hide the buttons) |
| School / experience timeline | `experiences` |
| Certifications | `certifications` |
| Skills and the scrolling marquee | `skillCategories` |

Files to drop in `public/`:

- `resume.pdf`, then set `profile.resumeUrl = "/resume.pdf"`
- project screenshots, e.g. `public/projects/portfolio.png`, then set `image: "/projects/portfolio.png"`
- a photo of you, then replace the emoji in `src/components/portfolio/HeroSection.tsx`

## Contact form

There is no email backend yet, so the form opens the visitor's email app with the
message filled in. To receive messages directly, connect a service such as
Formspree or Resend.
