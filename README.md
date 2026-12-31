# Praveen Kumar portfolio

[Live portfolio](https://praveen-portfolio-brown.vercel.app) · [Project catalog](https://praveen-portfolio-brown.vercel.app/#projects)

A Next.js App Router portfolio using React, strict TypeScript, Tailwind CSS, MDX, Motion, GSAP, React Three Fiber and Drei. The typography and all visual assets are local. No paid service or account is required to browse the site.

## Windows setup

Install Node.js 24 LTS with npm and Chrome. In PowerShell from this directory run

```powershell
npm.cmd ci
Copy-Item .env.example .env.local
npm.cmd run dev
```

Skip the copy if you already have a local settings file. Visit http://localhost:3000. Use Ctrl+K or the search icon to navigate. The production and development commands use Webpack for the MDX plugins. For a production preview run `npm.cmd run build` then `npm.cmd start`.

## Content and launch checklist

- Edit `data/portfolio.ts` to update profile, roles, availability, skills, services, journey, project records, article index and credentials. Review the introductory copy and the default available status before launch.
- The About photo is in `public/praveen.png`. Edit the LinkedIn URL, phone and email in the profile. NEXT_PUBLIC_EMAIL can override the default address. The PDF route builds a single English page from these records. Check spacing after edits or put your own file in public and set resume to /resume.pdf.
- Create matching `content/projects/<slug>.mdx` or `content/blog/<slug>.mdx` files. Use trusted local MDX only. Use plain English level-two article headings with unique text for the table of contents. Reading time uses 210 words/minute. Sample posts are noindex and absent from the sitemap. Change sample to false only for approved articles.
- The GitHub filter shows all project records with a repo name. Add new repositories to data/portfolio.ts and create matching case studies. Confirm a public demo before setting demo. Use public screenshots for preview images. AURA Paris, DuoChat, Ashwin Coaching Center, SmartDine QR, the interview playbook and Tejas Computer Institute have captured landing pages. Other thumbnails are concept art. The PDF keeps its own selection in app/resume/route.ts so adding a website does not overflow the printed page.
- The GitHub section caches public data hourly, reads up to 100 recently updated repositories and counts the primary languages and stars of non-forks. A token is optional. No contribution graph is inferred from events.
- FAQ matching lives in `lib/faq.ts`. It returns portfolio text only. There is no external model call. The assistant is mounted in `components/Shell.tsx`.
- See DESIGN.md and styles/site.css for tokens, layout and motion. Run `node_modules/.bin/tsx.cmd scripts/render.ts` after editing the particle geometry to regenerate the two static images.

## Email and environment

Only NEXT_PUBLIC_EMAIL is intended for the browser. Keep SMTP and GitHub credentials in the server environment. Never commit .env.local. Use a verified SMTP_FROM address, CONTACT_TO inbox, SMTP_HOST, SMTP_USER and SMTP_PASS. Port 465 uses implicit TLS. Other ports require STARTTLS. Restart or redeploy after changing settings. Without these values, the UI explicitly saves a text draft locally and the contact endpoint returns 503 for valid requests. Check delivery with a staging mailbox before opening the form to visitors.

The server enforces JSON size limits and Zod validation. The inquiry includes a hidden honeypot. Limits are four submissions and thirty FAQ queries per minute per process and client IP on Vercel, shared locally. Separate instances and cold starts do not share counters. Add provider-level rate limits or a shared store for high traffic.

## Verification

```powershell
npm.cmd run lint
npm.cmd run check
npm.cmd test
npm.cmd run build
npm.cmd run e2e
```

Playwright starts the production server on 127.0.0.1 port 3218 or uses an existing one there. Stop stale servers before testing another build. Set PW_CHANNEL to msedge for Edge. Test viewport widths include 320, 390, 768, 1440 and 2200 pixels. Automated axe scans cover both home themes. Verify keyboard, reduced motion, zoom, screen reader output and real devices manually too. Lighthouse results depend on the device, hosting and cache.

## Vercel

1. Put the source and lockfile in your Git repository. Omit node_modules, .next, local settings, test outputs and reports.
2. Import the repository as a new Vercel project with this folder as root. The package specifies Node.js 24 and vercel.json selects Next.js, npm ci and npm run build. API routes require a server runtime.
3. The default deployment needs no secrets. Leave SITE_URL blank for the Vercel production domain, or set it to your custom HTTPS origin and redeploy. Configure SMTP only for direct email delivery. Without SMTP the contact section offers a downloadable draft and email link.
4. Deploy a preview. Verify the résumé, social image, project links, GitHub section, robots.txt, sitemap.xml and test mailbox. Review the owner details above before promoting the preview and attaching a custom domain.

## Third-party components

The shadcn/ui skeleton is adapted from the New York registry. The button uses locally styled CVA variants. Dialogs, tooltips and command search use Radix UI and cmdk. Technology marks come from Simple Icons and retain their respective owners’ rights. Fonts are distributed by Fontsource. See the dependencies for their licenses.

## Project finder and 3D modes

Use Portrait, Neural core or Galaxy in the hero. The three portrait shortcuts open AI, Data Analytics and Full-Stack filters. Mobile and reduced-motion views use static particle renders. Regenerate both scenes with the render script above.

Filter by technology or live demo availability. Search supports multiple words in any order. Share view copies the current URL including the public search text. Compare opens a keyboard-accessible dialog where visitors can switch either project. Data for the comparison comes from the same project records as the cards.
