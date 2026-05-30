# Cosmic Universe Explorer

A fully frontend, cinematic space exploration experience built with React, Vite, Tailwind CSS, Three.js, Framer Motion, GSAP, and Lenis. Designed for GitHub Pages deployment.

## Project Structure

```
.
├─ public/
│  └─ favicon.svg
├─ src/
│  ├─ components/
│  ├─ data/
│  ├─ hooks/
│  ├─ sections/
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ tailwind.config.js
├─ postcss.config.js
├─ vite.config.js
└─ package.json
```

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

This project is pre-configured with a base path for the repository name:

- Set in vite.config.js as `/cosmic-universe-explorer/`
- If your repo name differs, update the `base` value in [vite.config.js](vite.config.js)

Deploy using:

```bash
npm run deploy
```

## Notes

- Ambient audio is synthesized with Web Audio and starts only after the user toggles it.
- Heavy sections are lazy-loaded to keep performance high.
- Global gradients and starfield are GPU-friendly and optimized for smooth scrolling.

## Texture Attribution

- Planet textures are from Solar System Scope (CC-BY 4.0): https://www.solarsystemscope.com/textures/

## Future Enhancements

- Add real planetary textures (public domain maps) and normal maps.
- Replace procedural audio with a mastered ambient soundtrack.
- Add interactive mission log and saved exploration states.
- Integrate a mobile-friendly guided tour mode.
