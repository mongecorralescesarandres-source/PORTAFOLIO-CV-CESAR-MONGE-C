# César Monge — Network & Security Engineering Portfolio

Premium dark-mode portfolio starter built with Next.js App Router, React, TypeScript and Tailwind CSS v4. Includes a responsive homepage, professional experience, certifications, technical skills, anonymized project case studies, lab section, technical blog, printable résumé, metadata, Open Graph defaults, JSON-LD, robots.txt and sitemap.

## 1. Requirements

- Node.js 20.9+
- npm
- Git (recommended)

## 2. Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Update `.env.local` with the real domain, professional email, LinkedIn and GitHub URLs. Do not publish placeholder contact details.

## 3. Personalize before publishing

Review these files first:

- `lib/site.ts` — name, professional email, domain and social profiles.
- `lib/content.ts` — experience, certifications, skills, projects and blog content.
- `app/layout.tsx` — metadata and SEO defaults.
- `app/resume/page.tsx` — printable résumé.
- `app/globals.css` — visual system and responsive behavior.

### Accuracy and confidentiality checklist

1. Verify every certification title, date, credential status and exam code.
2. Verify employment dates, official job titles and employer names.
3. Do not claim production experience with a vendor, cloud platform or tool unless you can substantiate it in an interview.
4. The Fortinet, Palo Alto, AWS, Azure, Python, Ansible and Terraform terms are currently grouped as skills/areas to validate. Adjust their placement to distinguish hands-on experience, training and learning goals.
5. Project examples are intentionally generalized. Do not add customer names, IP addresses, internal hostnames, network diagrams, credentials, screenshots or other confidential data without written authorization.
6. Replace the résumé page's general summary with a final, verified CV before sharing it with recruiters.
7. Add real testimonials only with the author's permission.

## 4. SEO checklist

- Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS domain.
- Set a real professional contact email and social URLs.
- Add a custom Open Graph image at `public/og-image.png` (1200 × 630) and reference it in `app/layout.tsx`.
- Add a favicon and web app icons.
- Verify the site in Google Search Console and Bing Webmaster Tools.
- Submit `/sitemap.xml`.
- Add descriptive alt text to any portfolio images and diagrams.
- Use one clear H1 per page and descriptive page titles.
- Add internal links between projects, technical articles and skill pages.
- Publish original articles consistently; do not create keyword-stuffed pages.
- Consider adding a privacy notice if analytics, tracking or a contact-form provider is introduced.

SEO is a foundation, not a ranking guarantee.

## 5. Deploy to Vercel

1. Push this project to a Git repository.
2. Import the repository in Vercel.
3. Use the Next.js preset and default build command `npm run build`.
4. Add the environment variables from `.env.example`.
5. Add your custom domain and verify DNS.
6. Test metadata, sitemap, mobile layout and the résumé print view.

Vercel is the simplest recommended deployment for this Next.js starter.

## 6. Deploy to Cloudflare Pages / Workers

This project uses the OpenNext Cloudflare adapter. For current Next.js support, deploy it as a Cloudflare Worker using the adapter workflow (rather than assuming a static Pages export).

```bash
npm install
npx wrangler login
npm run cf:preview
npm run cf:deploy
```

Review `wrangler.toml`, configure the Cloudflare account and production domain, and follow the current OpenNext Cloudflare documentation for any compatibility or binding changes. Some Next.js features and runtime APIs may have platform-specific constraints.

## 7. Content structure

Blog articles are currently stored in `lib/content.ts` for simplicity. For a larger editorial workflow, move to MDX files or a headless CMS and add categories, tags, author metadata, canonical URLs and article-specific social images.

## 8. Important

This is a strong, editable starter—not a claim that a domain, email, résumé PDF, testimonials, verified credentials or production deployment have already been configured. Validate all personal and technical claims before publishing.
