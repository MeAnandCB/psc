// Local server: serves the app and fetches live news / PSC notifications (browsers cannot, because of CORS).
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { NEWS_FEEDS, NEWS_FEEDS_ML, parseRss, collectNotifications } from './lib/feeds.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
};

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 StudyApp/1.0' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}`);
  return res.text();
}

// PSC last dates are Indian dates, wherever the server runs. The en-CA format is YYYY-MM-DD.
export const indiaDate = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(d);

export function createServer({ fetcher = fetchText, cacheDir = path.join(ROOT, '.cache'), publicDir = path.join(ROOT, 'public') } = {}) {
  const memory = new Map();

  // Serve a fresh copy when possible; fall back to the last good copy when the source is unreachable.
  async function cached(key, ttlMs, force, load) {
    const file = path.join(cacheDir, `${key}.json`);
    let entry = memory.get(key);
    if (!entry) {
      entry = await readFile(file, 'utf8').then(JSON.parse).catch(() => null);
      if (entry) memory.set(key, entry);
    }
    const age = entry ? Date.now() - Date.parse(entry.fetchedAt) : Infinity;
    if (age < (force ? 60000 : ttlMs)) return entry;
    try {
      const fresh = { ...(await load()), fetchedAt: new Date().toISOString() };
      memory.set(key, fresh);
      await mkdir(cacheDir, { recursive: true });
      await writeFile(file, JSON.stringify(fresh));
      return fresh;
    } catch (error) {
      if (entry) return { ...entry, stale: true };
      throw error;
    }
  }

  return http.createServer(async (req, res) => {
    const send = (status, type, body) => {
      res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      res.end(body);
    };
    const json = (status, data) => send(status, 'application/json; charset=utf-8', JSON.stringify(data));
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') return json(405, { error: 'Method not allowed' });
      const url = new URL(req.url, 'http://localhost');
      const force = url.searchParams.get('refresh') === '1';

      if (url.pathname === '/api/news') {
        const cat = url.searchParams.get('cat') || 'kerala';
        if (!Object.hasOwn(NEWS_FEEDS, cat)) return json(400, { error: 'Unknown news category' });
        const ml = url.searchParams.get('lang') === 'ml';
        const data = await cached(`news-${ml ? 'ml-' : ''}${cat}`, 15 * 60000, force, async () => {
          const items = parseRss(await fetcher((ml ? NEWS_FEEDS_ML : NEWS_FEEDS)[cat]));
          if (!items.length) throw new Error('The news feed returned no items');
          return { items };
        });
        return json(200, data);
      }

      if (url.pathname === '/api/notifications') {
        const data = await cached('notifications', 3 * 3600000, force, () => collectNotifications(fetcher, indiaDate()));
        return json(200, data);
      }

      const rel = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname).slice(1);
      const file = path.resolve(publicDir, rel);
      if (!file.startsWith(path.resolve(publicDir) + path.sep)) return json(403, { error: 'Forbidden' });
      const body = await readFile(file).catch(() => null);
      if (body === null) return send(404, 'text/plain; charset=utf-8', 'Not found');
      return send(200, TYPES[path.extname(file)] ?? 'application/octet-stream', body);
    } catch (error) {
      return json(502, { error: error.message });
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const lan = process.argv.includes('--lan');
  const port = Number(process.env.PORT) || 4173;
  const server = createServer();
  server.on('error', error => {
    console.error(error.code === 'EADDRINUSE' ? `Port ${port} is busy. The app may already be running: open http://localhost:${port}` : error.message);
    process.exit(1);
  });
  server.listen(port, lan ? '0.0.0.0' : '127.0.0.1', () => {
    console.log(`Kerala PSC study app: http://localhost:${port}`);
    if (lan) {
      for (const net of Object.values(os.networkInterfaces()).flat()) {
        if (net.family === 'IPv4' && !net.internal) console.log(`On your phone (same Wi-Fi): http://${net.address}:${port}`);
      }
    }
    console.log('Press Ctrl+C to stop.');
  });
}
