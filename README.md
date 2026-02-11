# DES ED26 — Design Education Symposium Website

Vite + React project for the Design Education Symposium 2027, IIT Hyderabad.

## Quick Start

### Prerequisites
- **Node.js** 18+ → [Download here](https://nodejs.org/)
- **VS Code** (recommended) → [Download here](https://code.visualstudio.com/)

### Setup in VS Code

1. **Extract the zip** to a folder, e.g. `des-ed26/`

2. **Open in VS Code**
   - File → Open Folder → select `des-ed26/`

3. **Open the terminal** in VS Code (`Ctrl + ~` or `Cmd + ~`)

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Start dev server**
   ```bash
   npm run dev
   ```

6. **Open in browser** → `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder — ready to deploy to any hosting.

### Deploy

Upload the `dist/` folder to:
- **Netlify** → drag & drop at netlify.com/drop
- **Vercel** → `npx vercel` in terminal
- **GitHub Pages** → push `dist/` to `gh-pages` branch
- **Any static hosting** → just upload the `dist/` folder

## Project Structure

```
des-ed26/
├── index.html              ← Entry HTML (loads fonts)
├── package.json            ← Dependencies & scripts
├── vite.config.js          ← Vite configuration
├── public/                 ← Static assets (favicon, etc.)
└── src/
    ├── main.jsx            ← React entry point
    ├── App.jsx             ← Root component (composes all sections)
    ├── styles/
    │   └── index.css       ← Global styles, CSS variables, reset
    ├── data/
    │   └── content.js      ← All conference content (edit here!)
    ├── hooks/
    │   └── useFadeIn.js    ← Scroll animation hook
    └── components/
        ├── FadeIn.jsx      ← Reusable fade-in wrapper
        ├── Navbar.jsx/.css
        ├── Hero.jsx/.css
        ├── About.jsx/.css
        ├── Themes.jsx/.css
        ├── Format.jsx/.css
        ├── Dates.jsx/.css
        ├── Audience.jsx/.css
        ├── Sponsors.jsx/.css
        ├── Collaborate.jsx/.css
        └── Footer.jsx/.css
```

## Editing Content

All text, dates, tracks, sponsor tiers, etc. live in **`src/data/content.js`**.
Edit that single file to update content across the entire site.

## Design Specs

- **Font**: Bricolage Grotesque (loaded via Google Fonts)
- **Colors**: Cyan `#00B4D8`, Gold `#FFB800`, Black `#1A1A1A`, Blue `#0088CC`
- **Responsive**: 3 breakpoints — 1024px, 768px, 480px
