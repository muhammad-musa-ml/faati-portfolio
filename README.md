# faati-portfolio

The portfolio site of Fatima Mohsin Khan, UI/UX designer and data analyst: a scroll-driven page with a particle sky, project cards, three small psychology experiments, a skills section and a chat page that answers questions from a notes file.

**Live:** https://muhammad-musa-ml.github.io/faati-portfolio/ · **Résumé page:** https://muhammad-musa-ml.github.io/faati-portfolio/resume.html

## What's inside

- **The sky:** about 16,000 GPU particles in one draw call that morph through seven formations as you scroll, written in GLSL with no models or textures.
- **Seven chapters:** hero, education timeline, project cards, three experiments (Hick's law, Fitts's law, the Von Restorff effect) that measure your own behavior in the browser, skills, a few personal facts and contact.
- **The design lens:** a toggle that marks the site's own design decisions with the psychology behind them.
- **An AI twin:** a chat that answers from [`public/persona/knowledge.md`](./public/persona/knowledge.md). It states what is not in the notes before it answers anything else, and the notes include a list of things the project work did not do.
- **Also:** a command palette (`Ctrl/⌘ K`), a printable résumé page, reduced-motion and no-WebGL fallbacks and full keyboard navigation.

## Stack

Vite 8, vanilla JavaScript, three.js (a custom ShaderMaterial), GSAP ScrollTrigger and Lenis, with self-hosted fonts (Instrument Serif, Bricolage Grotesque and Spline Sans Mono). No frameworks, no trackers.

## The chat

The chat tries providers in order and falls back gracefully:

| Tier | Provider | Needs |
|------|----------|-------|
| 1 | Gemini 2.5 Flash | a free API key in `public/config.json` |
| 2 | Pollinations.ai | nothing; currently blocked for browser origins, kept as a free retry |
| 3 | Offline notes | nothing; the Q&A in `public/persona/faq.json`, labeled as offline mode |

No key is set yet, so the chat runs in offline mode. A key placed in `public/config.json` ships to the browser by design, so it should be restricted to this site's address and to the Generative Language API and be attached to no billing.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

`?instant` skips the boot animation, and `?instant&at=work` opens a chapter directly.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. If the repository moves to another account, Pages stays on "GitHub Actions", and `base` in [`vite.config.js`](./vite.config.js) changes only if the repository name changes.

## Content

All the words live in three files, described in [CONTENT-GUIDE.md](./CONTENT-GUIDE.md): `src/content/site-content.json` (the site and résumé page), `public/persona/knowledge.md` (what the chat knows) and `public/persona/faq.json` (the offline answers).
