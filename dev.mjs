// Runs the page and the two backend functions on your own machine: npm run dev
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import live from './api/live.js';
import shot from './api/shot.js';

const ROOT = import.meta.dirname, PORT = process.env.PORT || 3000;
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.pdf': 'application/pdf' };
const PUBLIC = new Set(fs.readdirSync(ROOT).filter(f => TYPES[path.extname(f)]));

// Look for a normal Chrome, because the bundled one only runs on Vercel's servers.
process.env.CHROME ||= ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => fs.existsSync(p)) || '';

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  req.query = Object.fromEntries(url.searchParams);
  res.status = code => ((res.statusCode = code), res);
  res.send = body => res.end(body);
  res.json = data => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)); };
  if (url.pathname === '/api/live') return live(req, res);
  if (url.pathname === '/api/shot') return shot(req, res);
  const file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  if (!PUBLIC.has(file)) return res.status(404).send('Not found');
  res.setHeader('Content-Type', TYPES[path.extname(file)]);
  fs.createReadStream(path.join(ROOT, file)).pipe(res);
}).listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
