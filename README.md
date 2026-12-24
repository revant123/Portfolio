# Portfolio

My portfolio site: a black and white coding setup with live data from my projects.

**Live: [revant-shukla.vercel.app](https://revant-shukla.vercel.app)**

## What it does

- Shows new screenshots of my three live projects, their status and latest change, refreshed every hour
- Counts the problems I have solved on Codeforces and LeetCode
- Demonstrates the overselling bug that [QuickKart](https://github.com/revant123/quickkart) prevents, and the fix
- Includes a working terminal, skills as keycaps you can throw, and my resume

## Stack

- **Frontend:** HTML, CSS and JavaScript modules, with no build step. [Three.js](https://threejs.org) for the 3D desk, [Matter.js](https://brm.io/matter-js/) for the keycaps and [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling, all loaded from a CDN
- **Backend:** two Node.js functions on Vercel, with Puppeteer and headless Chromium for the screenshots

## Files

| File | What it does |
|---|---|
| `index.html` | All the text and sections |
| `style.css` | Colours, layout and fonts |
| `main.js` | Navigation, live numbers, overselling demo, terminal and keycaps |
| `scene.js` | The 3D desk; its monitors show code from my repositories |
| `motion.js` | Portrait made of code, 2,250-order particle scene and moving type |
| `api/live.js` | Collects data from GitHub, Codeforces, LeetCode and my sites |
| `api/shot.js` | Photographs each live project, on desktop or phone size |
| `dev.mjs` | Runs everything locally |
| `vercel.json` | Time and memory limits for the functions |

## How the hourly refresh works

```
visitor → page → /api/live and /api/shot → Vercel's cache (1 hour) → GitHub, Codeforces, LeetCode, live projects
```

The first visit after an hour fetches new data, and everyone else gets the saved copy. If a source doesn't answer, the page keeps the last built-in value and tries again sooner. The page also asks again every hour while it stays open.

## Run it

You need Node.js 22 and Google Chrome.

```bash
git clone https://github.com/revant123/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open http://localhost:3000. If Chrome is somewhere unusual, set its path: `CHROME=/path/to/chrome npm run dev`. No API keys are needed.

## Built with AI assistance

Claude wrote the code. I chose the direction and references, supplied the content, and gave feedback on each version.
