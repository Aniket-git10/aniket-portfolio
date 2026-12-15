# Aniket Atole — Developer Portfolio

**Live Portfolio:** [aniket-portfolio-drab-omega.vercel.app](https://aniket-portfolio-drab-omega.vercel.app)

Personal developer portfolio showcasing full-stack development, AI integration, computer vision projects and professional experience.

## Technology Stack

- **Framework & UI:** React 18, TypeScript, Custom CSS
- **Build Tool:** Vite 6
- **CI / Hosting:** GitHub Actions, Vercel
- **Media & Optimization:** Responsive WebP imagery, MP4 video preview (with GIF fallback), lazy loading, semantic HTML, Open Graph & JSON-LD metadata

## Key Features

- Responsive layout across desktop, tablet, and mobile viewports with accessible mobile navigation (`Esc` key support and ARIA states)
- Interactive project preview galleries with screenshot tabs and play/pause toggle for the Gesture Tune demonstration (respecting `prefers-reduced-motion`)
- One-time scroll reveal animations via `IntersectionObserver` with reduced-motion support
- Direct resume download (`public/resume.pdf`)
- One-click copy-to-clipboard email action and direct contact links
- SEO metadata, `robots.txt`, SVG favicon, and structured data (`Person` schema)

## Featured Projects

### 01 / OpsForge
*Full Stack + AI* — A collaborative workspace for software teams, combining task management, real-time updates and AI assistance.
- **Stack:** React, TypeScript, Node.js, MongoDB, Socket.IO, Gemini
- **Highlights:** Interactive Kanban boards and analytics, role-based access and real-time collaboration, AI service with a deterministic fallback
- **Repository:** [github.com/Aniket-git10/OpsForge](https://github.com/Aniket-git10/OpsForge)

### 02 / Gesture Tune
*Computer Vision + Audio* — A webcam becomes a musical instrument. Play notes and chords with your hands, entirely in the browser.
- **Stack:** Next.js, MediaPipe, Web Audio, Three.js, Vitest
- **Highlights:** Two-hand tracking and three interaction modes, nine chord gestures and five instrument sounds, client-side processing, testing and Vercel deployment
- **Repository:** [github.com/Aniket-git10/gesture-tune](https://github.com/Aniket-git10/gesture-tune)
- **Live Demo:** [gesture-tune-zeta.vercel.app](https://gesture-tune-zeta.vercel.app/)

## Local Installation

```bash
git clone https://github.com/Aniket-git10/aniket-portfolio.git
cd aniket-portfolio
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

`npm run build` runs TypeScript type-checking (`tsc --noEmit`) followed by `vite build`, outputting production assets to `dist/`.

## Deployment

- **Platform:** Vercel (Framework: Vite, Install: `npm install`, Build: `npm run build`, Output: `dist`)
- **CI:** GitHub Actions workflow in `.github/workflows/build.yml` runs `npm install` and `npm run build` on pushes and pull requests.

## Contact

- **Name:** Aniket Atole
- **Location:** Pune, India
- **Email:** [aniketatole4@gmail.com](mailto:aniketatole4@gmail.com)
- **Phone:** +91 7499135082
- **GitHub:** [github.com/Aniket-git10](https://github.com/Aniket-git10)
- **LinkedIn:** [linkedin.com/in/aniket-atole-b60533322](https://www.linkedin.com/in/aniket-atole-b60533322)
