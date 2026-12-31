<div align="center">
  <img src="./favicon.svg" alt="Atlantic Films Mark" width="76" />

  <h1>Atlantic Films — Film &amp; Commercial Production Showcase</h1>

  <p>
    <strong>A multi-page production house experience spanning Portugal and Spain, powered by Three.js, GSAP ScrollTrigger, Lenis smooth scrolling, and editorial project previews.</strong>
  </p>

  <p>
    <a href="https://annorisfdez.github.io/atlantic-films/">
      <img src="https://img.shields.io/badge/Live%20Demo-annorisfdez.github.io%2Fatlantic--films-ED2C66?style=for-the-badge&labelColor=111111" alt="Live Demo" />
    </a>
    &nbsp;
    <a href="https://github.com/annorisfdez/atlantic-films">
      <img src="https://img.shields.io/badge/GitHub-annorisfdez%2Fatlantic--films-EAEAEA?style=for-the-badge&labelColor=111111" alt="GitHub Repository" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Three.js-WebGL-111111?style=for-the-badge&logo=threedotjs&logoColor=EAEAEA" alt="Three.js" />
    <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-ED2C66?style=for-the-badge&logo=greensock&logoColor=FFFFFF" alt="GSAP ScrollTrigger" />
    <img src="https://img.shields.io/badge/Lenis-Smooth%20Scroll-111111?style=for-the-badge&labelColor=1E1E1E" alt="Lenis" />
    <img src="https://img.shields.io/badge/Node.js-Static%20Server-111111?style=for-the-badge&logo=nodedotjs&logoColor=68A063" alt="Node.js" />
  </p>
</div>

---

<div align="center">
  <a href="https://annorisfdez.github.io/atlantic-films/">
    <img src="./atlantic-films-demo.gif" alt="Atlantic Films animated walkthrough preview" width="100%" />
  </a>
  <br />
  <sub><em>Live preview recorded from the production showcase — <a href="https://annorisfdez.github.io/atlantic-films/">open the interactive demo</a>.</em></sub>
</div>

---

## What It Does

**Atlantic Films** is a multi-page film and commercial production house showcase covering shoots across **Portugal and Spain**. It pairs a high-contrast cinema hero with interactive project lists, dedicated routes for **Work**, **Long Format**, **Directors**, **Locations**, **Clients**, **About Us**, and **Contact Us**, and smooth scroll-driven transitions orchestrated by **GSAP**, **ScrollTrigger**, **Lenis**, and **Three.js**.

---

## What Problem It Solves

Commercial production houses need to surface directors, shooting locations, client credentials, and full-bleed campaign imagery quickly for agencies and executive producers. **Atlantic Films** organizes hundreds of curated visual assets inside a fast, cohesive multi-page layout that keeps art direction front and center on both wide studio monitors and mobile screens.

---

## Who It's For

- **Film and commercial production houses** looking for an editorial, portfolio-first site structure spanning rosters, locations, and case work.
- **Creative agencies and producers** browsing visual references, location scouting reels, and director profiles.
- **Frontend engineers** exploring multi-page static routing paired with **GSAP ScrollTrigger**, **Lenis**, and custom hover-preview interactions (`custom.js`).

---

## Key Features

- **Multi-Page Editorial Architecture:** Clean dedicated HTML routes for `work/`, `long-format/`, `directors/`, `locations/`, `clients/`, `about-us/`, `contact-us/`, `privacy-policy/`, and `terms-and-conditions/`.
- **Interactive Hero Project Switcher:** Custom `custom.js` layer wires `.home__hero__projects-list-item` interactions with instant visual updates in the hero frame.
- **Scroll-Driven Cinema Choreography:** Integrates **GSAP + ScrollTrigger** with **Lenis** smooth scrolling for fluid typography reveals and staggered gallery transitions.
- **Three.js &amp; Canvas Visual Layers:** Adds subtle depth and responsive visual polish without weighing down navigation speed.
- **Lightweight Local Node Server (`server.mjs`):** Serves modern MIME types (`.webp`, `.avif`, `.woff2`, `.glb`, `.ktx2`, `.wasm`) locally on `http://127.0.0.1:5190` with clean security headers.
- **Static Asset Integrity:** Self-contained `assets/` bundle deployed cleanly from `main` to GitHub Pages.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Structure** | Multi-page HTML5, CSS3, custom JavaScript (`custom.js`, `custom.css`) |
| **Motion & Scroll** | GSAP, ScrollTrigger, Lenis smooth scroll |
| **Graphics & Canvas** | Three.js, HTML5 Canvas |
| **Media Format** | Optimized WebP, AVIF, and JPG production photography |
| **Local Server & Checks** | Node.js ESM (`server.mjs`, port `5190`, `npm run check`) |
| **Hosting** | GitHub Pages (`main` branch static deployment) |

---

## Live Demo

Explore the live interactive experience here: **[https://annorisfdez.github.io/atlantic-films/](https://annorisfdez.github.io/atlantic-films/)**

**What to try:**
1. Interact with the **home hero project list** to preview featured productions directly in the opening stage.
2. Scroll smoothly down the landing page to inspect the staggered editorial layout, client showcase, and cinema footer transitions.
3. Navigate across **Work**, **Directors**, **Locations**, and **Long Format** to explore the full multi-page production directory.

---

## How to Install & Run Locally

Clone the repository and run the included zero-dependency Node.js server (`server.mjs`):

```bash
git clone https://github.com/annorisfdez/atlantic-films.git
cd atlantic-films
node server.mjs
```

Or use the npm scripts from `package.json`:

```bash
npm start
# Syntax-check custom.js and server.mjs
npm run check
```

Open **`http://127.0.0.1:5190`** in your browser. You can override the port with `PORT=8080 node server.mjs`.

---

## Key Screenshots

### Live Website Walkthrough

| Desktop Hero (`1440×900`) | Featured Production Showcase |
| :---: | :---: |
| <img src="./assets/showcase/01-hero.png" alt="Atlantic Films Hero" width="420" /> | <img src="./assets/showcase/02-mid-top.png" alt="Atlantic Films Core Experience" width="420" /> |

| Editorial Grid &amp; Roster | Footer &amp; Finale |
| :---: | :---: |
| <img src="./assets/showcase/03-mid-bottom.png" alt="Atlantic Films Interactive Showcase" width="420" /> | <img src="./assets/showcase/04-footer.png" alt="Atlantic Films Footer" width="420" /> |

<div align="center">
  <p><strong>Mobile Responsive View (<code>390×844</code>)</strong></p>
  <img src="./assets/showcase/05-mobile.png" alt="Atlantic Films Mobile View" width="260" />
</div>

---

## What I Learned Building It

- **Multi-page media orchestration:** Serving nearly 400 production images cleanly across nested routes while keeping paths deterministic for both `node server.mjs` and GitHub Pages subpaths.
- **Zero-dependency static server craft:** Writing a tight ESM server (`server.mjs`) supporting modern media, fonts, binary 3D formats, and safe path resolution.
- **Balancing boldness and clarity:** Letting stark editorial typography and magenta (`#ed2c66`) brand accents frame photography without visual clutter.
- **Progressive DOM enhancement:** Adding interactive project-list switching in `custom.js` cleanly on top of pre-rendered static HTML.

---

## Project Status & Future Improvements

**Current status:** Live, responsive, and deployed on GitHub Pages with a verified multi-page structure and local Node.js development server.

**Planned improvements:**
- Add **location &amp; genre filter chips** on the `work/` and `locations/` archive pages.
- Implement a **fullscreen lightbox reel player** with keyboard arrows for director portfolios.
- Convert remaining legacy JPEG assets to **WebP/AVIF responsive `srcset` sets** for even faster mobile loads.
- Add **`prefers-reduced-motion` safeguards** across GSAP ScrollTrigger timelines.
