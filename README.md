# Sharayu Patil — Data Analyst Portfolio

Premium dark-themed portfolio for Sharayu Patil, Data Analyst & Business Intelligence specialist.

## Tech Stack

- **Next.js 15** — App Router
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **Lucide React** — Icons

## Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Dark analytics dashboard aesthetic
- ✅ Animated skill bars with IntersectionObserver
- ✅ Typing animation hero
- ✅ Animated stat counters
- ✅ Live dashboard showcase with animated charts
- ✅ Filterable tech stack grid
- ✅ Smooth scroll navigation
- ✅ SEO metadata, OpenGraph, Twitter Cards
- ✅ Sitemap & robots.txt
- ✅ Contact form via mailto
- ✅ Accessible markup

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Build & Deploy

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Click Deploy — zero configuration needed

## Project Structure

```
app/
├── layout.tsx          # Root layout with fonts & metadata
├── page.tsx            # Main page assembling all sections
├── globals.css         # Global styles, CSS variables, animations
├── sitemap.ts          # Auto-generated sitemap
└── robots.ts           # Robots.txt

components/
├── layout/
│   ├── Navbar.tsx      # Sticky nav with mobile menu
│   └── Footer.tsx      # Footer with nav links & social icons
├── ui/
│   ├── GlowOrb.tsx     # Decorative background glow element
│   └── SectionTitle.tsx # Reusable section header component
├── animations/
│   └── useInView.ts    # IntersectionObserver hooks + counter
├── dashboard/
│   └── DashboardSection.tsx  # Animated BI dashboard mockup
└── sections/
    ├── HeroSection.tsx        # Typing hero with stat counters
    ├── SkillsSection.tsx      # Animated skill progress bars
    ├── ProjectsSection.tsx    # Project cards with hover effects
    ├── TechStackSection.tsx   # Filterable tech grid
    ├── EducationSection.tsx   # Education + certifications
    ├── AboutSection.tsx       # About me + quick facts
    ├── WorkflowSection.tsx    # 5-step analytics process
    └── ContactSection.tsx     # Contact form + social links

lib/
├── constants.ts        # All data (skills, projects, tech, etc.)
├── utils.ts            # cn() helper + scrollToSection
└── metadata.ts         # SEO metadata config

types/
└── index.ts            # TypeScript interfaces
```

## Contact

**Sharayu Patil**
- Email: sharayupatil67345@gmail.com
- LinkedIn: [linkedin.com/in/sharayu02](https://www.linkedin.com/in/sharayu02/)
- GitHub: [github.com/sh0210](https://github.com/sh0210)
