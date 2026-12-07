# Amrutha Kommina — Portfolio

Personal portfolio website of **Amrutha Kommina**, B.Tech Electrical Engineering student at IIT Ropar and Full Stack Developer.

**Live demo** (after deploy): Deploy to Vercel with one click.

## Features

- Modern, professional dark theme
- Smooth scroll & Framer Motion animations
- Fully responsive (mobile → desktop)
- Featured projects with live demos & GitHub links
- Skills, Experience (PORs), Achievements
- SEO-friendly metadata
- Clean component architecture

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Project Structure

```
portfolio/
├── public/                 # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css     # Global styles + Tailwind
│   │   ├── layout.tsx      # Root layout + metadata
│   │   └── page.tsx        # Main page assembling sections
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── lib/
│       └── utils.ts        # cn() helper
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy — no extra configuration needed

## Contact

- Email: amruthak910@gmail.com
- GitHub: [amrutha-kommina](https://github.com/amrutha-kommina)
- LinkedIn: [amrutha-kommina](https://linkedin.com/in/amrutha-kommina)

---

Built with ❤️ for software internship applications and beyond.
