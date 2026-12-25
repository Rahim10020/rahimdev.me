# Rahim ALI | Portfolio

A modern personal portfolio website built with Next.js, React, TypeScript, and Tailwind CSS. This project presents my work as a software developer, with a focus on clean interfaces, strong UX, polished animations, and a professional personal brand.

> **This is my previous portfolio.** Its address, https://rahim-ali-dev.vercel.app/, now redirects to the new one: https://rahim-dev-me.vercel.app/ (redirects are in `next.config.ts`). Only `/resume.pdf` is still served from here.

## About

I am a software developer specializing in:

- Flutter
- Django
- Next.js
- Android and Kotlin
- Full-stack web and mobile application development

This portfolio highlights my profile, selected projects, technical skills, and the best ways to contact me for freelance or collaborative work.

## Features

- Modern landing page and hero presentation
- About section with personal profile and resume access
- Project showcase with featured work
- Contact section for business inquiries
- Dark and light theme support
- English language support
- Smooth scrolling and subtle motion effects
- Custom cursor and interactive polish
- SEO metadata and social sharing setup
- Vercel analytics integration
- Fully responsive design for mobile, tablet, and desktop

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- GSAP
- Lenis
- Vercel Analytics
- Custom local fonts and SVG icons

## Project structure

```text
rahimdev.me/
├── public/
│   ├── fonts/
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── site.webmanifest
│   └── og-image.jpg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── icons/
│   │   ├── providers/
│   │   ├── sections/
│   │   └── ui/
│   ├── contexts/
│   ├── lib/
│   └── types/
├── .gitignore
├── eslint.config.mjs
├── global.d.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── vercel.json
├── README.md
├── todo.txt
└── package-lock.json
```

## Getting started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/Rahim10020/rahimdev.me.git
cd rahimdev.me
npm install
```

### Run locally

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Available scripts

```bash
npm run dev
npm run build
npm run lint
```

## Production build

```bash
npm run build
```

The project is configured for deployment on Vercel and uses a standalone build in Next.js.

## Deployment

This portfolio is designed to be deployed on Vercel, but it can also be hosted on other Node.js-compatible environments.

Recommended deployment steps:

1. Push the repository to GitHub
2. Import the project on Vercel
3. Configure environment variables if needed
4. Deploy the project
5. Verify the metadata and Open Graph previews

## SEO and metadata

The app includes:

- metadata configuration
- Open Graph tags
- social sharing support
- JSON-LD schema for personal profile data
- custom favicon and manifest configuration

## Contact

- Email: rahim100codeur@gmail.com
- LinkedIn: https://www.linkedin.com/in/rahim-ali-a6003226b
- GitHub: https://github.com/Rahim10020

## License

This project does not currently declare a license.

## Credits

Built with passion by Rahim ALI.
